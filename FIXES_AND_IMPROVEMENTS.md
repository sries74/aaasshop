# Fixes Applied & Future Recommendations

**Date**: 2026-02-19
**Branch**: `fix/website-issues`

---

## Issues Found & Fixed

### 1. Dependencies Not Installed
**Problem**: `node_modules` only contained empty placeholder directories. Every package showed `UNMET DEPENDENCY`. The site could not run at all.
**Fix**: Ran `npm install`.
**Future**: Always commit `package-lock.json` and run `npm install` after cloning. Consider adding a `postinstall` check or CI step that fails if `node_modules` is stale.

---

### 2. Prisma Schema Provider Mismatch
**Problem**: `prisma/schema.prisma` declared `provider = "sqlite"` but the `DATABASE_URL` in `.env` pointed to a PostgreSQL server. Prisma would generate a SQLite client that could never connect.
**Fix**: Changed provider to `"postgresql"` and ran `prisma generate`.
**Future**: The provider and the URL protocol must always match. Use `postgresql://` → `provider = "postgresql"`, `file:./dev.db` → `provider = "sqlite"`.

---

### 3. Tailwind Keyframe Name Syntax Error (Build Blocker)
**Problem**: In `tailwind.config.ts`, the keyframe `pulse-slow` was written as a bare unquoted key:
```ts
// WRONG - hyphens are not valid in bare JS object keys
pulse-slow: { ... }
```
This caused a CSS parse error that **broke the entire production build**.
**Fix**: Quoted the key: `"pulse-slow": { ... }`
**Future**: Any Tailwind keyframe or animation name containing a hyphen must be a quoted string key in the config object.

---

### 4. @react-three/fiber Version Incompatibility
**Problem**: `@react-three/fiber` v8 uses internal React APIs (`ReactCurrentOwner`) that were removed/changed in React 18.3+. This caused a `Runtime TypeError: Cannot read properties of undefined (reading 'ReactCurrentOwner')` on every page load, making the homepage completely broken.
**Fix**: Upgraded to React 19 + `@react-three/fiber` v9 + `@react-three/drei` v10, which are built for modern React.
**Future**: When upgrading React, always check that `@react-three/fiber` and other renderer-level libraries are compatible. The fiber version must match the React version range it supports.

---

### 5. Three.js Animation Loop Running Before Geometry Initialized
**Problem**: `useFrame` starts executing immediately on mount, but `useEffect` (which sets up the Three.js `BufferAttribute` geometry) runs after the first render. This caused `geometry.attributes.position` to be `undefined`, crashing with `Cannot read properties of undefined (reading 'array')`.
**Fix**: Added null guards before accessing geometry attributes in the animation loop:
```ts
if (particlePointsRef.current && particlePointsRef.current.geometry.attributes.position) {
```
**Future**: In `@react-three/fiber`, always guard `geometry.attributes.*` access in `useFrame` because the first few frames run before `useEffect` completes geometry setup.

---

### 6. Static Pre-rendering Failing Without Database
**Problem**: `generateStaticParams` in `rules/[slug]/page.tsx` queried Prisma at build time. Without a reachable database, `npm run build` failed completely. The sitemap had the same issue.
**Fix**:
- Added `export const dynamic = "force-dynamic"` to the rule detail page
- Changed `generateStaticParams` to return `[]`
- Wrapped all Prisma calls in the sitemap in a `try/catch` that falls back to static routes only
- Added `export const dynamic = "force-dynamic"` to `competition/page.tsx`

**Future**: Any page that reads from a database should either be fully dynamic (`force-dynamic`) or have its static generation guarded so a missing DB doesn't block the build. Never call Prisma unconditionally in `generateStaticParams` without a fallback.

---

### 7. Missing Input Validation on API Routes
**Problem**: All four API routes (`/api/skills`, `/api/agents`, `/api/workflows`, `/api/rules`) accepted raw query parameters without validation. A `search` param could be 10,000 characters, `limit` could be `NaN`, and `parseInt` failures were silent.
**Fix**: Added [Zod](https://zod.dev) schema validation to all routes:
```ts
const schema = z.object({
  search: z.string().min(1).max(100).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  page: z.coerce.number().int().min(1).default(1),
});
```
**Future**: Always validate API inputs at the boundary with Zod or similar. Never pass raw query params directly to database queries.

---

### 8. No Rate Limiting on API Routes
**Problem**: All API routes were open to unlimited requests — trivial to abuse with a simple loop, causing excessive database load and cost.
**Fix**: Added a simple in-memory rate limiter (`src/lib/ratelimit.ts`) capping at 100 requests/hour per IP, applied to all four API routes.
**Future**: For production, replace the in-memory limiter with [Upstash Redis rate limiting](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview) — in-memory limiters reset on server restart and don't work across multiple instances.

---

### 9. TypeScript `any` Cast on User.tier
**Problem**: `auth.ts` used `(user as any).tier` to access a custom field, losing all type safety.
**Fix**: Created `src/types/next-auth.d.ts` to extend the NextAuth module with proper types:
```ts
declare module "next-auth" {
  interface User { tier: "free" | "premium" | "enterprise"; }
}
```
**Future**: Always extend NextAuth types rather than casting to `any`. Custom session fields need module augmentation.

---

## Development Workflow Improvements

### Use Turbopack in Development
**Before**: `"dev": "next dev"` — uses webpack, which compiles 1400+ modules on first request (~10 seconds cold start).
**After**: `"dev": "next dev --turbopack"` — uses Rust-based Turbopack, 5-10x faster incremental compilation (~1-2s after first load).
**Note**: Turbopack is production-stable as of Next.js 15. Use it for all local development. Production builds still use webpack.

---

## Remaining Recommendations for Production

### Replace In-Memory Rate Limiter
The current `src/lib/ratelimit.ts` uses a `Map` in server memory. This resets on redeploy and won't work if you run multiple server instances (e.g. on Vercel with multiple serverless functions).
**Recommended**: [Upstash Ratelimit](https://upstash.com/docs/redis/sdks/ratelimit-ts/overview) — serverless-compatible Redis-backed rate limiting, free tier available.

### Set a Strong NEXTAUTH_SECRET
`.env` currently has `your-secret-key-here-min-32-characters`. This must be replaced with a cryptographically random value before going to production:
```bash
openssl rand -base64 32
```

### Configure GitHub OAuth Credentials
`.env` has placeholder values for `GITHUB_ID` and `GITHUB_SECRET`. Auth will silently do nothing until these are set with real OAuth app credentials from [github.com/settings/developers](https://github.com/settings/developers).

### Database Connection Pooling
For serverless deployments (Vercel), direct PostgreSQL connections will exhaust the connection limit quickly. Use [PgBouncer](https://www.pgbouncer.org/) or [Prisma Accelerate](https://www.prisma.io/data-platform/accelerate) to pool connections.

### Upgrade Three.js
`package.json` pins `three@^0.160.0` (from early 2024). The current version is 0.172+. Newer versions have performance improvements and bug fixes. Since `@react-three/drei` v10 and `@react-three/fiber` v9 support newer Three.js versions, this is a safe upgrade:
```bash
npm install three@latest @types/three@latest
```

### Add Error Monitoring
Console errors in production are invisible. Add [Sentry](https://sentry.io) for error tracking:
```bash
npm install @sentry/nextjs
```
This is especially important for catching database errors and Three.js failures in production.

### Environment Variable Validation at Startup
Add runtime validation so the app fails fast with a clear message if required env vars are missing, rather than crashing later with cryptic errors:
```ts
// src/lib/env.ts
import { z } from "zod";
const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
});
export const env = envSchema.parse(process.env);
```

### Three.js Performance (Medium Priority)
- The node connection line recalculation runs O(n²) every frame — cache which nodes are connected at initialization and only update positions in the animation loop
- Use squared distance (`dx*dx + dy*dy + dz*dz`) instead of `distanceTo()` (which calls `sqrt`) in the particle mouse-influence calculation
- On mobile, disable antialiasing and reduce particle count for better frame rates
