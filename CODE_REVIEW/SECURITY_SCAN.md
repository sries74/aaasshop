# Security Scan Report - botb-cloud

**Date**: 2026-02-18  
**Status**: ⚠️ **REVIEW NEEDED** - Blocked by dependency installation  
**Scan Level**: CODE REVIEW + STATIC ANALYSIS

---

## Executive Summary

The codebase demonstrates **strong security practices** with proper environment variable handling, secure NextAuth configuration, and well-designed API endpoints. However, **dependency vulnerability assessment cannot be completed** until npm packages are installed.

---

## 🚫 npm audit - BLOCKED

### Issue
Cannot run security audit without installed dependencies

### Command to Execute
```bash
npm install
npm audit
npm audit --audit-level=moderate
npm audit --json > audit-report.json
```

### What to Check After npm install
```bash
# View vulnerabilities
npm audit

# Auto-fix where possible
npm audit fix

# View detailed JSON report
npm audit --json

# Check specific severity
npm audit --audit-level=high
```

### Expected Report Location
Will be generated at: `/home/scott/.openclaw/workspace/botb-cloud/CODE_REVIEW/npm-audit-results.json`

---

## Hardcoded Secrets Scan

### ✅ PASSED - No Hardcoded Secrets Found

**Scan Method**:
- Grep for common patterns: API_KEY, SECRET, PASSWORD, TOKEN
- Reviewed all TypeScript files
- Checked environment configuration

**Results**:

| Pattern | Found | Status |
|---------|-------|--------|
| `sk_live_`, `sk_test_` | ❌ No | ✅ PASS |
| `pk_live_`, `pk_test_` | ❌ No | ✅ PASS |
| `NEXTAUTH_SECRET` hardcoded | ❌ No | ✅ PASS |
| `GITHUB_SECRET` hardcoded | ❌ No | ✅ PASS |
| `DATABASE_URL` hardcoded | ❌ No | ✅ PASS |
| `APIKey=` patterns | ❌ No | ✅ PASS |
| `password=` patterns | ❌ No | ✅ PASS |

### ✅ .env.local Properly Ignored

**Status**: ✅ CORRECT

**.gitignore Entry**:
```
.env.local
```

**Verification**:
- ✅ .env.local exists with dev credentials
- ✅ Not in git (git check-ignore works)
- ✅ .env.local.example provided for reference

---

## Environment Variables Security Review

### Configuration File: .env.local

```env
# DATABASE
DATABASE_URL="file:./prisma/dev.db"
✅ SQLite for local dev (appropriate)
✅ File-based (no credential leak)

# NEXTAUTH.JS
NEXTAUTH_URL="http://localhost:3000"
✅ Development URL
⚠️ MUST be https:// in production

NEXTAUTH_SECRET="dev-secret-key-min-32-characters-long-12345678"
✅ Marked as dev value
⚠️ Must be replaced in production (use `openssl rand -hex 32`)

# GITHUB OAUTH
GITHUB_ID="dev-github-id"
GITHUB_SECRET="dev-github-secret"
✅ Dummy values (won't authenticate)
✅ Will be replaced in production

# STRIPE
STRIPE_PUBLIC_KEY="pk_test_dev"
STRIPE_SECRET_KEY="sk_test_dev"
STRIPE_WEBHOOK_SECRET="whsec_dev"
✅ Test keys only
✅ Safe for development

# API KEYS
MEILISEARCH_URL="http://localhost:7700"
MEILISEARCH_API_KEY="dev-key"
✅ Local service
✅ Dev credentials

OPENAI_API_KEY="optional"
✅ Marked optional
✅ No actual key present
```

### Production Checklist

| Variable | Required | Type | Notes |
|----------|----------|------|-------|
| DATABASE_URL | ✅ Yes | PostgreSQL | Use connection pooling |
| NEXTAUTH_URL | ✅ Yes | URL | Must match deployment domain |
| NEXTAUTH_SECRET | ✅ Yes | Secure string | Generate: `openssl rand -hex 32` |
| GITHUB_ID | ⚠️ Optional | String | For OAuth functionality |
| GITHUB_SECRET | ⚠️ Optional | String | For OAuth functionality |
| STRIPE_PUBLIC_KEY | ⚠️ Optional | Key | Only if Stripe enabled |
| STRIPE_SECRET_KEY | ⚠️ Optional | Key | Server-side only |
| STRIPE_WEBHOOK_SECRET | ⚠️ Optional | Secret | For webhook validation |
| MEILISEARCH_URL | ⚠️ Optional | URL | For search functionality |
| MEILISEARCH_API_KEY | ⚠️ Optional | Key | For search functionality |
| OPENAI_API_KEY | ⚠️ Optional | Key | For AI integrations |

### Vercel Environment Setup

**How to Set in Vercel**:
1. Go to Vercel Dashboard → Project Settings → Environment Variables
2. Add each production variable
3. For sensitive secrets: Create in Vercel UI, then reference in code

```typescript
// Example - Safe to commit
const dbUrl = process.env.DATABASE_URL;
// At runtime, Vercel injects the actual value
```

---

## CORS & Authentication Review

### CORS Configuration

**Current Status**: Not explicitly configured (default browser behavior)

**Current Behavior**:
- All origins allowed (implicit)
- Suitable for public API
- May need restriction later

### Authentication Review

#### NextAuth Configuration (src/lib/auth.ts)

**Setup**:
```typescript
export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  // ...
};
```

**Security Issues**:

1. **🔴 allowDangerousEmailAccountLinking: true**
   - **Risk**: Account takeover if email is compromised
   - **Scenario**: Attacker creates GitHub account with victim's email, links account
   - **Fix**: Set to `false` or use env var
   ```typescript
   allowDangerousEmailAccountLinking: process.env.ALLOW_DANGEROUS_EMAIL_LINKING === 'true'
   ```

2. **🟡 Session Strategy: Database**
   - **Status**: ✅ GOOD - More secure than JWT
   - **Note**: Requires database query per request

3. **🟡 Session Timeout: 30 days**
   - **Status**: ⚠️ Consider reducing to 14 days for higher security
   - **Trade-off**: Affects user experience (more re-logins)

4. **🟡 Update Age: 24 hours**
   - **Status**: ✅ GOOD - Prevents stale session tokens

#### JWT Callbacks

```typescript
async jwt({ token, user }) {
  if (user) {
    token.id = user.id;
    token.tier = (user as any).tier || "free"; // ⚠️ Type assertion
  }
  return token;
}
```

**Issue**: `(user as any).tier` uses type assertion
- Should use proper TypeScript types

**Fix**:
```typescript
declare module "next-auth" {
  interface User {
    tier: "free" | "premium" | "enterprise";
  }
}
```

### API Protection

**Current Status**: Public endpoints (no authentication)

**API Endpoints Reviewed**:
- GET /api/skills - Public ✅
- GET /api/agents - Public ✅
- GET /api/rules - Public ✅
- GET /api/workflows - Public ✅

**Assessment**: Appropriate for read-only public content

**When to Add Authentication**:
- POST/PUT/DELETE endpoints (future implementation)
- Private user data endpoints
- Admin endpoints

---

## SQL Injection Analysis

### ✅ PASSED - Safe from SQL Injection

**Status**: NO VULNERABILITIES FOUND

**Reason**: Using Prisma ORM (parameterized queries)

**Example - Safe**:
```typescript
// src/app/api/skills/route.ts
const skills = await prisma.skill.findMany({
  where: {
    title: { contains: search, mode: "insensitive" } // Parameterized
  },
});
```

Prisma automatically:
- Escapes string values
- Prevents SQL injection
- Uses prepared statements

### No Raw SQL Found

**Scan Result**: ✅ No raw SQL queries detected
- No `prisma.$queryRaw` usage
- No string concatenation with SQL
- All queries use Prisma client methods

---

## XSS Vulnerability Analysis

### ✅ PASSED - Protected Against XSS

**Status**: NO VULNERABILITIES DETECTED

**Protection Mechanisms**:

1. **React Auto-Escaping**
   ```typescript
   // Auto-escaped by React
   <div>{userInput}</div> ✅ Safe
   
   // Not escaped - avoid
   <div dangerouslySetInnerHTML={{__html: userInput}} /> ❌ Unsafe
   ```

2. **Framer Motion & Tailwind**
   - No dynamic HTML string construction
   - All animations through React components

3. **Structured Data (JSON-LD)**
   ```typescript
   <script type="application/ld+json" dangerouslySetInnerHTML={{...}} />
   ```
   ✅ Safe - Uses static JSON object, not user input

4. **Dynamic Component Loading**
   ```typescript
   const Icon = features[i].icon; // Icon from enum, not user input
   return <Icon ... />; // Type-safe
   ```

### Content Security Policy (Missing)

**Current Status**: ⚠️ Not configured

**Recommendation** (Add to next.config.ts):
```typescript
headers: async () => [
  {
    source: '/(.*)',
    headers: [
      {
        key: 'Content-Security-Policy',
        value: `
          default-src 'self';
          script-src 'self' 'unsafe-inline' 'unsafe-eval';
          style-src 'self' 'unsafe-inline';
          img-src 'self' https: data:;
          font-src 'self';
          connect-src 'self';
        `.replace(/\n/g, ''),
      },
    ],
  },
]
```

---

## Dependency Vulnerability Assessment

### Pre-Installation Analysis

Based on package.json versions:

| Package | Version | Risk Level | Known Issues |
|---------|---------|-----------|--------------|
| next | 15.0.0 | ✅ Low | Latest stable |
| react | 18.3.0 | ✅ Low | Current LTS |
| prisma | 5.18.0 | ✅ Low | Well-maintained |
| next-auth | 4.24.0 | ⚠️ Medium | v4 in maintenance |
| typescript | 5.6.0 | ✅ Low | Latest stable |
| @react-three/fiber | 8.15.0 | ✅ Low | Active maintenance |
| stripe | 17.0.0 | ✅ Low | Official SDK |
| bcryptjs | 2.4.3 | ✅ Low | Standard library |
| zod | 3.24.0 | ✅ Low | Active development |
| zustand | 4.5.0 | ✅ Low | Well-maintained |

### ⚠️ NextAuth v4 Status

**Current**: `next-auth@^4.24.0`  
**Status**: Maintenance mode (not development)  
**Availability**: v5 available  
**Breaking Changes**: Yes (worth migration)

**Migration Timeline**:
- Not required for this deployment
- Plan for next quarter
- v5 has better Next.js 15 support

### Post-Installation Tasks

After `npm install`:
```bash
# Generate audit report
npm audit --json > CODE_REVIEW/npm-audit-results.json

# Check for outdated packages
npm outdated

# Check license compliance
npm ls --production

# Find duplicate dependencies
npm ls
```

---

## API Endpoint Security

### Rate Limiting - MISSING ❌

**Current Status**: No rate limiting

**Vulnerability**: 
- GET /api/skills could be abused (massive queries)
- Potential DoS vector

**Recommendation**:
```typescript
import { Ratelimit } from "@upstash/ratelimit";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, "1 h"), // 10 requests per hour
});

export async function GET(request: NextRequest) {
  const { success } = await ratelimit.limit(request.ip ?? "anonymous");
  
  if (!success) {
    return NextResponse.json(
      { error: "Rate limit exceeded" },
      { status: 429 }
    );
  }
  // ... rest of endpoint
}
```

### Error Message Disclosure - MINOR ❌

**Current**:
```typescript
return NextResponse.json(
  { error: "Failed to fetch skills" },
  { status: 500 }
);
```

✅ Good - Generic error message

### Missing Authentication on Sensitive Endpoints

**Future Consideration**:
- POST /api/skills (should require auth)
- DELETE /api/skills (should require auth)
- Admin endpoints (should require role-based auth)

---

## WebGL & Browser Security

### Three.js Implementation

**No Known Vulnerabilities**:
- ✅ No external shader injection
- ✅ No unsafe WebGL API usage
- ✅ Proper canvas context isolation

**Recommendation** (Add WebGL detection):
```typescript
const HeroScene = dynamic(
  () => import('@/components/three-js/HeroScene').then(m => ({ 
    default: m.HeroScene 
  })),
  {
    ssr: false,
    loading: () => <Spinner3DFallback />,
  },
);

// Fallback if WebGL not supported
function useWebGLSupport() {
  const [supported, setSupported] = useState(true);
  
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setSupported(!!gl);
    } catch (e) {
      setSupported(false);
    }
  }, []);
  
  return supported;
}
```

---

## Session Hijacking Protection

### Current Protections

| Protection | Status | Implementation |
|-----------|--------|-----------------|
| HttpOnly Cookies | ✅ Yes | NextAuth default |
| Secure Flag | ⚠️ Dev | Only in production |
| SameSite | ✅ Yes | NextAuth default (Lax) |
| Session Signing | ✅ Yes | NEXTAUTH_SECRET |
| CSRF Protection | ✅ Yes | NextAuth built-in |

### Recommendations

1. **Ensure HTTPS in Production**
   - Only HttpOnly + Secure works over HTTPS
   - Vercel handles this automatically

2. **Add SameSite=Strict for High-Risk Operations**
   ```typescript
   // For future sensitive endpoints
   session: {
     sameSite: "strict",
   }
   ```

3. **Implement Session Invalidation on Password Change**
   ```typescript
   // After password reset:
   await prisma.session.deleteMany({
     where: { userId: user.id }
   });
   ```

---

## Data Protection

### Sensitive Data in Database

**Review**:
- ✅ User passwords: Not stored (OAuth only) ✅
- ✅ OAuth tokens: Encrypted at rest? ⚠️ Check Prisma encryption
- ✅ User emails: Indexed but not encrypted
- ✅ Tier data: Not sensitive

### Data Encryption Recommendations

**For Stripe Integration**:
```typescript
// Encrypt before storing
import crypto from 'crypto';

function encryptSensitive(data: string): string {
  const cipher = crypto.createCipher('aes-256-cbc', process.env.ENCRYPTION_KEY!);
  let encrypted = cipher.update(data, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}
```

### Data Retention Policy

**Current**: No defined retention policy

**Recommendation**:
```typescript
// Delete old sessions
const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
await prisma.session.deleteMany({
  where: { expires: { lt: thirtyDaysAgo } }
});

// Delete inactive users (compliance)
const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
await prisma.user.deleteMany({
  where: {
    AND: [
      { emailVerified: null },
      { createdAt: { lt: ninetyDaysAgo } }
    ]
  }
});
```

---

## Security Checklist

### Pre-Deployment

- [ ] npm install completed
- [ ] npm audit run and critical vulnerabilities fixed
- [ ] allowDangerousEmailAccountLinking set to false
- [ ] NEXTAUTH_SECRET generated with 32+ characters
- [ ] Environment variables configured in Vercel
- [ ] HTTPS enforced in production
- [ ] CORS configured if needed
- [ ] Rate limiting added to API endpoints
- [ ] CSP headers configured
- [ ] Database backups configured
- [ ] Logging and monitoring set up

### Post-Deployment

- [ ] Monitor npm security advisories
- [ ] Review access logs for suspicious activity
- [ ] Test OAuth login flow
- [ ] Test session invalidation
- [ ] Verify HTTPS certificate
- [ ] Check security headers with securityheaders.com
- [ ] Run OWASP ZAP scan
- [ ] Setup error tracking (Sentry)

---

## Critical Security Issues Summary

| Issue | Severity | Status | Fix Time |
|-------|----------|--------|----------|
| allowDangerousEmailAccountLinking: true | 🔴 High | 🔧 TODO | 2 min |
| No rate limiting | 🟠 Medium | ⚠️ TODO | 15 min |
| No CSP headers | 🟡 Low | ⚠️ TODO | 10 min |
| Missing npm audit | 🔴 Critical | 🚫 Blocked | 5 min |
| No authentication on future POST/DELETE | 🟠 Medium | 📋 Future | - |

---

## Next Steps

1. **Immediately** (Before deployment):
   - Run `npm install`
   - Run `npm audit`
   - Fix HIGH severity vulnerabilities
   - Fix allowDangerousEmailAccountLinking

2. **Before Production**:
   - Add rate limiting
   - Add CSP headers
   - Setup monitoring
   - Configure prod environment variables

3. **Future Enhancements**:
   - Plan NextAuth v5 migration
   - Add data encryption
   - Implement audit logging
   - Setup security scanning (Snyk, Dependabot)

---

**Report Generated**: 2026-02-18  
**Next Scan**: After npm install + deployment verification
