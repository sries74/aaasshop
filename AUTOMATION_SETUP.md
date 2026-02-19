# Automated Code Review & Deployment Setup

This document explains the automated CI/CD pipeline that runs code reviews and security checks on every commit.

## What's Automated

### 1. **GitHub Actions** (On Every Push/PR)
```
.github/workflows/code-review.yml

Runs:
├─ npm audit (security vulnerabilities)
├─ TypeScript compilation check
├─ ESLint (code quality)
├─ Secret scanning (hardcoded API keys, passwords)
├─ Build verification (npm run build)
├─ Bundle size check
└─ Security report generation
```

**When it runs:**
- Every push to `main` or `develop`
- Every pull request to `main` or `develop`
- Blocks merge if critical issues found

**Time:** ~5-10 minutes per run

---

### 2. **Pre-Commit Hook** (Before You Push)
```
.husky/pre-commit

Runs locally:
├─ TypeScript check (tsc --noEmit)
├─ ESLint (src/ directory)
└─ Secret scanning (grep for hardcoded secrets)
```

**When it runs:**
- Before every `git commit`
- Prevents you from committing code with issues
- Can be skipped with `git commit --no-verify` (not recommended)

**Setup:**
```bash
npm install husky --save-dev
npx husky install
```

---

### 3. **Vercel Auto-Deployment**
```
vercel.json

Auto-deploys:
├─ Every push to main branch
├─ Runs build (npm run build)
├─ Deploys if successful
└─ Blocks deployment if build fails
```

**Workflow:**
```
You push code to main
    ↓
GitHub Actions runs checks (npm audit, TypeScript, etc.)
    ↓
If all pass, Vercel auto-deploys
    ↓
Live site updates automatically
```

---

## Initial Setup

### 1. Install Husky (Pre-Commit Hooks)
```bash
cd /home/scott/.openclaw/workspace/botb-cloud
npm install husky --save-dev
npx husky install
chmod +x .husky/pre-commit
```

### 2. Connect GitHub Repo
```bash
# If not already a GitHub repo
git init
git add .
git commit -m "Initial commit: botb-cloud with automated CI/CD"
git branch -M main
git remote add origin https://github.com/yourname/botb-cloud.git
git push -u origin main
```

### 3. GitHub Actions (Automatic)
- Actions tab should show "Automated Code Review & Security Checks"
- First run will execute automatically on push
- Check status at: `https://github.com/yourname/botb-cloud/actions`

### 4. Vercel Deployment
```bash
npm install -g vercel
vercel link  # Connect to GitHub repo
vercel --prod  # First deployment
```

Then configure in Vercel dashboard:
- Settings → Git → Auto-Deploy from main
- Settings → Environment Variables (add NEXTAUTH_SECRET, DATABASE_URL, etc.)

---

## The Workflow (After Setup)

### Local Development
```bash
# Make changes
nano src/app/page.tsx

# Commit (automatically runs pre-commit checks)
git commit -m "Update hero section"
# ↓ Husky runs checks locally
# ↓ If pass: commit succeeds
# ↓ If fail: commit blocked, fix issues

# Push to main
git push origin main
# ↓ GitHub Actions runs full checks
# ↓ If pass: Vercel auto-deploys
# ↓ Live site updates in ~2 min
```

### If Issues Are Found

**Local (pre-commit hook):**
```
❌ ESLint found unused variable in src/app/page.tsx
→ Fix the issue
→ `git add .`
→ `git commit` again
→ Husky re-checks
→ If pass: commit succeeds
```

**Remote (GitHub Actions):**
```
❌ npm audit found 1 critical vulnerability
→ Merge blocked (can't deploy)
→ Fix locally: `npm audit fix`
→ Push again
→ All checks pass
→ Deploy succeeds
```

---

## Monitoring

### GitHub Actions Dashboard
```
https://github.com/yourname/botb-cloud/actions
```
Shows:
- Status of each check (✅ pass or ❌ fail)
- Run time
- Any warnings/errors
- Artifacts (security reports, ESLint reports)

### Vercel Dashboard
```
https://vercel.com/yourname/botb-cloud
```
Shows:
- Deployment status
- Build logs
- Performance metrics
- Rollback option (1-click undo)

---

## Customization

### Adjust Security Level
Edit `.github/workflows/code-review.yml`:
```yaml
npm audit --audit-level=moderate  # Change to: low, moderate, high, critical
```

### Skip Pre-Commit Check (Emergency Only)
```bash
git commit --no-verify -m "Emergency fix"
```

### Disable Auto-Deploy (Use Manual Deployments)
In Vercel dashboard:
- Settings → Git → Toggle "Auto-Deploy" OFF
- Then manually deploy: `vercel --prod`

---

## Reports & Artifacts

After each GitHub Actions run, artifacts are saved:

**Location:** Actions → [Run Name] → Artifacts

**Files generated:**
- `security-report.txt` — npm audit results
- `npm-audit.json` — Full audit JSON
- `eslint-report.json` — Linting issues

Download to review locally.

---

## Troubleshooting

### Husky not running pre-commit checks
```bash
# Fix permissions
chmod +x .husky/pre-commit
chmod +x .husky/_/husky.sh

# Reinstall
npm install
npx husky install
```

### GitHub Actions taking too long
- Normal: 5-10 min
- If >20 min: Check Actions dashboard for errors
- Can manually cancel and retry

### Vercel deployment failing
```
Error: Build failed
→ Check: https://vercel.com/yourname/botb-cloud/deployments
→ Scroll through logs to find error
→ Fix locally
→ Push again
```

---

## What Happens If Checks Fail

| Scenario | What Happens | How to Fix |
|----------|-------------|-----------|
| **ESLint fails locally** | Commit blocked | Run `npx eslint src/ --fix`, then commit |
| **TypeScript errors** | Commit blocked | Fix type errors, then commit |
| **Hardcoded secret found** | Commit blocked | Remove secret, use env var instead |
| **npm audit finds issue** | GitHub Actions fail | Run `npm audit fix`, push again |
| **Build fails** | Vercel deployment blocked | Check Vercel logs, fix, push again |
| **Bundle size too large** | GitHub Actions warning | Review `.next` size, optimize code |

---

## Future Enhancements

Could add:
- [ ] Automated code formatting (Prettier)
- [ ] Unit test execution (Jest)
- [ ] Visual regression testing (Percy)
- [ ] Performance budget enforcement
- [ ] Lighthouse CI checks
- [ ] Slack notifications on deployment
- [ ] Auto-generated changelog

---

## Summary

**You write code → Checks run automatically → Issues caught early → Safe to deploy**

Everything is now set up for continuous integration & deployment. No manual reviews needed (unless critical issues).

Questions? Check the GitHub Actions logs or Vercel dashboard.
