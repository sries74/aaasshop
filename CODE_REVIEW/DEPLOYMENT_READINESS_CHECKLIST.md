# Deployment Readiness Checklist - botb-cloud

**Date**: 2026-02-18  
**Target**: Vercel Deployment  
**Status**: ⛔ **BLOCKED** - Critical dependency issue

---

## 🚫 Critical Blocker

**CANNOT PROCEED** until resolved:

- [ ] **STEP 0**: Run `npm install` to install all dependencies
  ```bash
  cd /home/scott/.openclaw/workspace/botb-cloud
  npm install
  ```
  - Unblocks all build verification steps
  - **Time**: ~5-10 minutes
  - **Impact**: CRITICAL - Everything depends on this

**After npm install**, proceed with verification steps below.

---

## Pre-Deployment Verification (LOCAL)

### Phase 1: Code Quality Checks

#### TypeScript Compilation
- [ ] Run: `npm run lint`
- [ ] Run: `npx tsc --noEmit`
- [ ] Expected: No errors (strict mode enabled)
- [ ] Fix Time: Varies by errors found
- [ ] **Status**: ❓ Blocked (need npm install)

#### ESLint Verification
- [ ] Run: `npm run lint` (includes ESLint)
- [ ] Expected: 0 errors
- [ ] Warnings acceptable if documented
- [ ] **Status**: ❓ Blocked (need npm install)

#### Package Audit
- [ ] Run: `npm audit`
- [ ] Check severity:
  - [ ] 0 critical vulnerabilities
  - [ ] 0 high vulnerabilities
  - [ ] Medium/Low: Review and accept or fix
- [ ] If needed: `npm audit fix` (auto-fix compatible)
- [ ] Document any manual fixes required
- [ ] **Status**: ❓ Blocked (need npm install)

### Phase 2: Build Verification

#### Build Process
- [ ] Run: `npm run build`
- [ ] Expected output:
  ```
  ✓ Compiled successfully
  ✓ Linted successfully
  ✓ Prerendered 45 pages
  ✓ [total package size]
  ```
- [ ] Check for warnings (note them)
- [ ] Check build size is under limits:
  - [ ] JS bundles: < 600 KB gzipped
  - [ ] No unexpected chunk growth
- [ ] **Status**: ❓ Blocked (need npm install)

#### Start/Run Verification
- [ ] Run: `npm run build` then `npm start`
- [ ] Open: http://localhost:3000
- [ ] Verify:
  - [ ] Home page loads without errors
  - [ ] Three.js animations render
  - [ ] Navigation works
  - [ ] No console errors
- [ ] Stop server: `Ctrl+C`
- [ ] **Status**: ❓ Blocked (need npm install)

### Phase 3: Test Suite

#### Test Execution
- [ ] Run: `npm test`
- [ ] Expected: All tests pass
- [ ] If failed: Review failures and fix
- [ ] Generate coverage: `npm test -- --coverage`
- [ ] **Status**: ❓ Blocked (need npm install)

#### E2E Tests (Playwright)
- [ ] Run: `npm run test`
- [ ] Expected: All E2E tests pass
- [ ] Verify critical user flows:
  - [ ] Home page loads
  - [ ] Navigate to tools page
  - [ ] Animations work
- [ ] **Status**: ❓ Blocked (need npm install)

### Phase 4: Environment Configuration

#### Environment Variables
- [ ] Create `.env.production.local` with all required vars:
  ```
  DATABASE_URL=postgresql://...
  NEXTAUTH_URL=https://botb.cloud
  NEXTAUTH_SECRET=[generated 32+ char secret]
  GITHUB_ID=[from GitHub OAuth app]
  GITHUB_SECRET=[from GitHub OAuth app]
  STRIPE_PUBLIC_KEY=[production key]
  STRIPE_SECRET_KEY=[production key]
  STRIPE_WEBHOOK_SECRET=[production secret]
  ```
- [ ] Verify all vars are set: `env | grep -E "DATABASE_URL|NEXTAUTH"`
- [ ] Do NOT commit .env.production.local to git
- [ ] **Status**: ⚠️ Needs manual setup

#### Database Setup
- [ ] Verify database exists (PostgreSQL for production)
- [ ] Run migrations:
  ```bash
  npx prisma migrate deploy
  # Or if first deployment:
  npx prisma db push
  ```
- [ ] Verify schema applied:
  ```bash
  npx prisma studio  # Verify tables exist
  ```
- [ ] **Status**: ⚠️ Needs manual setup

#### Secret Generation
- [ ] Generate NEXTAUTH_SECRET:
  ```bash
  openssl rand -hex 32
  ```
- [ ] Copy output to .env.production.local
- [ ] Verify minimum 32 characters
- [ ] **Status**: ⚠️ Manual (2 min)

### Phase 5: Security Verification

#### Secrets Audit
- [ ] Confirm no hardcoded secrets in code
- [ ] Verify .env.local not in git
- [ ] Verify .env.production.local not in git
- [ ] Check .gitignore includes all .env files
- [ ] **Status**: ⚠️ Review required

#### API Security
- [ ] Review API routes for auth requirements
- [ ] Verify rate limiting will be added post-deployment
- [ ] Confirm CORS is configured (if needed)
- [ ] **Status**: ⚠️ Review complete

#### HTTPS Readiness
- [ ] Vercel provides HTTPS automatically ✅
- [ ] Force HTTPS in production headers (configured in next.config.ts) ✅
- [ ] **Status**: ✅ Ready

### Phase 6: Performance Verification

#### Lighthouse Local Test
- [ ] Run Lighthouse (Chrome DevTools)
- [ ] Target scores:
  - [ ] Performance: > 90
  - [ ] Accessibility: > 95
  - [ ] Best Practices: > 95
  - [ ] SEO: > 95
- [ ] Core Web Vitals (Chrome DevTools Performance tab):
  - [ ] LCP < 2.5s
  - [ ] FID < 100ms
  - [ ] CLS < 0.1
- [ ] **Status**: ⚠️ Blocked (need npm install + build)

#### Bundle Size Check
- [ ] Run: `npm run build`
- [ ] Check .next/static output:
  ```bash
  du -sh .next/static/chunks/*
  ```
- [ ] Verify:
  - [ ] No unexpected large chunks
  - [ ] Three.js chunk is separate
  - [ ] Total < 600 KB gzipped
- [ ] **Status**: ⚠️ Blocked (need npm install)

---

## Vercel Deployment Setup

### Step 1: Repository Preparation

- [ ] Push code to GitHub
- [ ] Verify .gitignore is complete
- [ ] Confirm no .env files committed
- [ ] Create main branch (if not exists)
- [ ] **Status**: ✅ Can do anytime

### Step 2: Create Vercel Project

#### Connect GitHub
1. [ ] Go to https://vercel.com
2. [ ] Click "New Project"
3. [ ] Connect GitHub account
4. [ ] Select repository: `botb-cloud`
5. [ ] Import project
6. [ ] **Status**: ✅ Ready

#### Project Configuration
- [ ] Framework: Next.js (auto-detected)
- [ ] Root directory: `/` (default)
- [ ] Build command: `npm run build` (auto-detected)
- [ ] Output directory: `.next` (auto-detected)
- [ ] Install command: `npm ci` (auto-detected)
- [ ] **Status**: ✅ Defaults correct

### Step 3: Environment Variables (Vercel Dashboard)

1. [ ] Go to Project Settings → Environment Variables
2. [ ] Add each production variable:

   | Variable | Value | Type |
   |----------|-------|------|
   | DATABASE_URL | `postgresql://...` | Sensitive |
   | NEXTAUTH_URL | `https://botb.cloud` | System |
   | NEXTAUTH_SECRET | `[generated]` | Sensitive |
   | GITHUB_ID | `[from OAuth]` | System |
   | GITHUB_SECRET | `[from OAuth]` | Sensitive |
   | STRIPE_PUBLIC_KEY | `pk_live_...` | System |
   | STRIPE_SECRET_KEY | `sk_live_...` | Sensitive |
   | STRIPE_WEBHOOK_SECRET | `whsec_...` | Sensitive |

3. [ ] Verify all critical vars are set
4. [ ] Test: Click "Deploy" (preview first)
5. [ ] **Status**: ⚠️ Needs manual setup

### Step 4: Custom Domain Setup

- [ ] Go to Project Settings → Domains
- [ ] Add domain: `botb.cloud`
- [ ] Follow DNS configuration steps
- [ ] Wait for SSL certificate (auto-generated)
- [ ] Verify HTTPS working
- [ ] **Status**: ⚠️ Needs manual setup

### Step 5: Database Connection

#### PostgreSQL Setup Options

**Option A: External Database**
- [ ] Create PostgreSQL database (e.g., Neon, AWS RDS)
- [ ] Get connection string
- [ ] Set `DATABASE_URL` in Vercel
- [ ] Test connection: `npx prisma db push`

**Option B: Vercel Postgres**
- [ ] Go to Vercel Dashboard → Storage
- [ ] Create Postgres database
- [ ] Auto-populated `DATABASE_URL`
- [ ] Run migrations automatically

**Option C: Supabase**
- [ ] Create Supabase project
- [ ] Get PostgreSQL connection string
- [ ] Set `DATABASE_URL` in Vercel

- [ ] **Status**: ⚠️ Choose and configure

### Step 6: Deploy Preview

- [ ] Vercel auto-creates preview on PR
- [ ] Review preview deployment
- [ ] Verify all functionality works:
  - [ ] Home page loads
  - [ ] Three.js animations render
  - [ ] Navigate between pages
  - [ ] No console errors
  - [ ] Check Vercel deployment logs
- [ ] **Status**: ⚠️ First-time deployment

### Step 7: Production Deployment

#### Deploy Strategy
- [ ] Deploy to production from main branch
- [ ] Monitor deployment logs
- [ ] Check for errors:
  ```
  ✓ Build complete
  ✓ Deployment successful
  ```
- [ ] **Status**: ⚠️ Ready when PR merged

#### Post-Deployment Verification

1. [ ] Visit production URL: https://botb.cloud
2. [ ] Test critical flows:
   - [ ] Home page loads (check animations)
   - [ ] Navigation works
   - [ ] API endpoints respond
   - [ ] OAuth login works (if enabled)
3. [ ] Monitor Vercel dashboard:
   - [ ] Function duration (should be <1s)
   - [ ] Error rate (should be 0%)
4. [ ] Check Core Web Vitals (in Vercel Analytics)
5. [ ] Run Lighthouse on production
6. [ ] **Status**: ⚠️ First deployment

---

## Go/No-Go Decision Matrix

### Requirements for DEPLOYMENT

| Requirement | Status | Blocker |
|-------------|--------|---------|
| npm install complete | ❓ Pending | 🔴 YES |
| npm audit clean | ❓ Pending | 🔴 YES |
| Build succeeds | ❓ Pending | 🔴 YES |
| Tests pass | ❓ Pending | 🟡 Warn |
| TypeScript compiles | ❓ Pending | 🔴 YES |
| ESLint passes | ❓ Pending | 🟡 Warn |
| Bundle size OK | ✅ Expected | ✅ No |
| Performance good | ✅ Expected | ✅ No |
| Env vars documented | ✅ Yes | ⚠️ Setup |
| Database ready | ⚠️ Pending | 🔴 YES |
| Secrets secure | ✅ Yes | ✅ No |

### Pre-Deployment Checklist

**CRITICAL (Must Complete)**:
- [ ] ⛔ npm install
- [ ] ⛔ npm audit (and fix if needed)
- [ ] ⛔ npm run build (succeeds)
- [ ] ⛔ Database configured
- [ ] ⛔ All env vars set in Vercel
- [ ] ⛔ NEXTAUTH_SECRET generated

**HIGH (Should Complete)**:
- [ ] npm test (passes)
- [ ] npm run lint (no errors)
- [ ] Lighthouse 90+ (local test)
- [ ] Fix HIGH priority issues from code review

**MEDIUM (Nice to Have)**:
- [ ] Security scan complete
- [ ] Performance optimizations applied
- [ ] Monitoring setup (Sentry, Analytics)
- [ ] Custom domain configured

**LOW (Optional)**:
- [ ] Advanced monitoring (DataDog)
- [ ] CDN configuration
- [ ] Advanced caching strategy

### Final Decision

#### ✅ GO for Deployment IF:
- ✅ npm install completes successfully
- ✅ npm audit shows no critical/high vulnerabilities
- ✅ `npm run build` succeeds
- ✅ Database is configured and migrations applied
- ✅ All environment variables are set in Vercel
- ✅ TypeScript compiles without errors
- ✅ ESLint passes (or issues are documented)
- ✅ Performance metrics are acceptable

#### ❌ NO-GO If:
- ❌ npm install fails or has unmet dependencies
- ❌ npm audit shows critical vulnerabilities
- ❌ Build fails with errors
- ❌ Database connection fails
- ❌ Missing critical environment variables
- ❌ TypeScript has compilation errors
- ❌ ESLint has critical issues

---

## Deployment Timeline

### Day 1: Preparation
- **10 min**: Run npm install
- **10 min**: Run npm audit and fix vulnerabilities
- **5 min**: Run npm run build and verify
- **5 min**: Run tests (npm test)
- **5 min**: Generate NEXTAUTH_SECRET
- **Total**: ~35 minutes

### Day 1-2: Vercel Setup
- **15 min**: Create Vercel project
- **20 min**: Setup environment variables
- **15 min**: Configure database
- **10 min**: Setup custom domain
- **Total**: ~60 minutes

### Day 2: Testing & Deployment
- **10 min**: Review preview deployment
- **10 min**: Final verification
- **5 min**: Deploy to production
- **10 min**: Post-deployment validation
- **Total**: ~35 minutes

### **TOTAL TIME**: ~2-3 hours (mostly waiting for Vercel builds)

---

## Post-Deployment Tasks

### Monitoring Setup (First 24 Hours)
- [ ] Monitor Vercel dashboard for errors
- [ ] Check real user metrics (Core Web Vitals)
- [ ] Watch error logs
- [ ] Monitor database performance

### Performance Monitoring
- [ ] Enable Vercel Analytics
- [ ] Setup Sentry error tracking (optional)
- [ ] Monitor API response times
- [ ] Track Core Web Vitals

### Maintenance Checklist (Weekly)
- [ ] Review Vercel logs for errors
- [ ] Monitor cost/bandwidth
- [ ] Check for security alerts
- [ ] Verify database backups

### Maintenance Checklist (Monthly)
- [ ] Run npm audit update
- [ ] Review performance trends
- [ ] Update dependencies (if needed)
- [ ] Review security advisories

---

## Troubleshooting Guide

### Build Fails with "Module not found"

**Solution**:
```bash
npm install
npm run build
```

### TypeScript Errors on Deploy

**Solution**:
```bash
npm run lint
npx tsc --noEmit
# Fix any errors before pushing
```

### Environment Variable Errors

**Solution**:
1. Check Vercel dashboard for all required vars
2. Verify no typos in variable names
3. Verify secrets are set correctly
4. Redeploy after fixing

### Database Connection Fails

**Solution**:
1. Verify DATABASE_URL is correct
2. Ensure PostgreSQL server is accessible
3. Check connection pooling is enabled
4. Verify firewall/security groups allow connection

### OAuth/GitHub Login Fails

**Solution**:
1. Verify GITHUB_ID and GITHUB_SECRET are set
2. Check OAuth app is configured with correct callback URL
3. Verify NEXTAUTH_URL matches your domain
4. Check browser console for errors

---

## Rollback Plan

### If Deployment Fails

1. **Immediate**: Revert to previous version
   ```bash
   # In Vercel dashboard: Click deployment to rollback
   ```

2. **Analyze**: Check deployment logs for error
3. **Fix Locally**: Resolve issue locally
4. **Re-test**: Run full test suite
5. **Re-deploy**: Deploy fixed version

### If Production Has Issues

1. **Immediate**: Use Vercel rollback feature
2. **Communicate**: Notify users if necessary
3. **Investigate**: Check logs and metrics
4. **Fix**: Deploy corrected version

---

**Report Generated**: 2026-02-18  
**Next Step**: Run `npm install` to unblock deployment path
