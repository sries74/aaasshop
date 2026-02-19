# Verification Checklist for botb.cloud

Use this checklist to verify all components are working correctly after deployment or updates.

## Local Development Verification

### Setup & Dependencies
- [ ] Clone repository: `git clone <repo-url>`
- [ ] Install dependencies: `npm install`
- [ ] Check npm dependencies: `npm list --depth=0` (all green)
- [ ] No UNMET DEPENDENCIES errors
- [ ] Node.js version 20+ installed: `node --version`
- [ ] PostgreSQL 14+ running: `psql --version`

### Database
- [ ] PostgreSQL database created: `createdb botb_cloud`
- [ ] Connection string in `.env.local`: `DATABASE_URL=postgresql://...`
- [ ] Prisma migrations run: `npm run db:push`
- [ ] Prisma client generated: `npm run db:generate`
- [ ] Seed script executed: `npm run seed`
- [ ] Prisma Studio works: `npm run db:studio`

### Environment Variables
- [ ] `.env.local` file created from `.env.local.example`
- [ ] `DATABASE_URL` set correctly
- [ ] `NEXTAUTH_URL` set to `http://localhost:3000`
- [ ] `NEXTAUTH_SECRET` generated (min 32 chars)
- [ ] `GITHUB_ID` set (from GitHub OAuth app)
- [ ] `GITHUB_SECRET` set (from GitHub OAuth app)

### Development Server
- [ ] Development server starts: `npm run dev`
- [ ] No console errors on startup
- [ ] Server responds on `http://localhost:3000`
- [ ] Hot reload works (edit a file, page refreshes)
- [ ] TypeScript compilation successful: `npx tsc --noEmit`

### Pages & Routing
- [ ] Home page loads: `http://localhost:3000/`
- [ ] Rules page loads: `http://localhost:3000/rules`
- [ ] Skills page loads: `http://localhost:3000/skills`
- [ ] Workflows page loads: `http://localhost:3000/workflows`
- [ ] Agents page loads: `http://localhost:3000/agents`
- [ ] Competition page loads: `http://localhost:3000/competition`
- [ ] Dashboard loads (requires auth): `http://localhost:3000/dashboard`
- [ ] Sign-in page loads: `http://localhost:3000/auth/signin`
- [ ] 404 page shows for invalid routes

### Content Pages
- [ ] Rule listing displays sample data
- [ ] Rule detail page loads: `http://localhost:3000/rules/agent-architecture-fundamentals`
- [ ] Skills listing displays sample data
- [ ] Workflows listing displays sample data
- [ ] Agents listing displays sample data
- [ ] Filter and search functionality works

### Authentication
- [ ] Sign-in page loads without error
- [ ] GitHub OAuth button visible
- [ ] Can click "Sign in with GitHub"
- [ ] Redirected to GitHub OAuth consent page
- [ ] After authorization, redirected to dashboard
- [ ] User session persisted in database
- [ ] Sign out button visible on authenticated pages
- [ ] Can sign out successfully
- [ ] Redirect to sign-in page after sign-out

### UI & Design
- [ ] Page layout is responsive
- [ ] Mobile view works (check with dev tools)
- [ ] Dark mode toggle visible
- [ ] Dark mode switch works
- [ ] Light mode switch works
- [ ] Navbar displays navigation links
- [ ] Footer displays correctly
- [ ] Links navigate to correct pages
- [ ] Buttons are clickable and responsive

### API Routes
- [ ] GET `/api/rules` returns JSON with rules
- [ ] GET `/api/skills` returns JSON with skills
- [ ] GET `/api/workflows` returns JSON with workflows
- [ ] GET `/api/agents` returns JSON with agents
- [ ] Pagination parameters work: `?page=1&limit=10`
- [ ] Filter parameters work: `?category=Architecture`
- [ ] Search parameters work: `?search=test`
- [ ] Auth endpoints accessible: `/api/auth/signin`, etc.

### SEO & Meta Tags
- [ ] HTML title updated per page (check `<title>` tag)
- [ ] Meta description visible in page source
- [ ] Open Graph tags present: `og:title`, `og:description`
- [ ] Twitter Card tags present: `twitter:card`, `twitter:title`
- [ ] Favicon loads (if added)
- [ ] Robots.txt accessible: `http://localhost:3000/robots.txt`
- [ ] Sitemap accessible: `http://localhost:3000/sitemap.xml`
- [ ] JSON-LD schema present in page source

### Code Quality
- [ ] No ESLint errors: `npm run lint`
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] Production build succeeds: `npm run build`
- [ ] No console warnings about missing keys in lists
- [ ] No console warnings about hydration mismatch

## Production Deployment Verification

### Vercel Deployment
- [ ] GitHub repository created and public
- [ ] Repository connected to Vercel
- [ ] Vercel builds successfully
- [ ] Deployment shows green checkmark
- [ ] Preview URL works
- [ ] Production URL configured
- [ ] Domain DNS configured correctly
- [ ] SSL certificate provisioned
- [ ] HTTPS works (no mixed content warnings)

### Environment Variables (Production)
- [ ] `DATABASE_URL` points to production database
- [ ] `NEXTAUTH_URL` set to production domain
- [ ] `NEXTAUTH_SECRET` regenerated for production
- [ ] `GITHUB_ID` and `GITHUB_SECRET` from production OAuth app
- [ ] All variables set in Vercel dashboard

### Production Database
- [ ] PostgreSQL database created on Railway/Render
- [ ] Connection string verified
- [ ] Migrations run on production database
- [ ] Seed data populated (or created via admin)
- [ ] Database backups configured

### Production Site
- [ ] Website loads at `https://botb.cloud`
- [ ] All pages accessible and load correctly
- [ ] Images load (if any added)
- [ ] API routes return correct data
- [ ] Search functionality works
- [ ] Authentication works with real GitHub
- [ ] User sessions persist across page refreshes
- [ ] Dark mode works
- [ ] Responsive design works on mobile

### Security
- [ ] HTTPS enforced (no HTTP access)
- [ ] Security headers present:
  - [ ] X-Content-Type-Options: nosniff
  - [ ] X-Frame-Options: DENY
  - [ ] X-XSS-Protection: 1; mode=block
- [ ] No sensitive data in client bundle
- [ ] No API keys exposed in source code
- [ ] CORS properly configured
- [ ] CSRF protection enabled

### Performance
- [ ] Page load time < 3 seconds
- [ ] Lighthouse score >= 90:
  - [ ] Performance: >= 90
  - [ ] Accessibility: >= 90
  - [ ] Best Practices: >= 90
  - [ ] SEO: >= 90
- [ ] Core Web Vitals:
  - [ ] LCP < 2.5s
  - [ ] FID < 100ms
  - [ ] CLS < 0.1
- [ ] No CLS (layout shift) on page load
- [ ] Images optimized and lazy-loaded

### Monitoring & Analytics
- [ ] Vercel Analytics enabled
- [ ] Error tracking configured (if using)
- [ ] Database monitoring set up
- [ ] Uptime monitoring configured
- [ ] Email alerts enabled for failures

## GitHub & CI/CD Verification

### GitHub Repository
- [ ] Repository is public
- [ ] README.md displays correctly
- [ ] SETUP.md and DEPLOYMENT.md visible
- [ ] Code syntax highlighting works
- [ ] License file present (MIT)
- [ ] .gitignore working (node_modules not tracked)

### CI/CD Pipeline
- [ ] GitHub Actions workflow enabled
- [ ] Workflow runs on push to main
- [ ] Lint job passes
- [ ] Build job passes
- [ ] Type checking passes
- [ ] No skipped jobs
- [ ] Deployment to Vercel triggered automatically
- [ ] Failing tests block deployments

### Branch Protection
- [ ] Main branch protected
- [ ] Require status checks to pass
- [ ] Require pull request reviews (if team)
- [ ] Dismiss stale reviews on new pushes

## Content Verification

### Sample Content
- [ ] Rules populated (at least 2)
- [ ] Skills populated (at least 2)
- [ ] Workflows populated (at least 2)
- [ ] Agents populated (at least 2)
- [ ] Competition created with sample data
- [ ] User can view all content without signing in
- [ ] Authenticated users can see additional features

### Content Features
- [ ] Rules display view count
- [ ] Skills display rating and downloads
- [ ] Workflows display difficulty and time estimate
- [ ] Agents display rating and tags
- [ ] Competition shows leaderboard

## Accessibility Verification

### Keyboard Navigation
- [ ] Can tab through all interactive elements
- [ ] Can activate buttons/links with Enter
- [ ] Can dismiss dropdowns with Escape
- [ ] Focus visible on all elements

### Screen Reader
- [ ] Navigation structure makes sense
- [ ] Images have alt text (if present)
- [ ] Form labels associated with inputs
- [ ] ARIA labels where needed

### Color & Contrast
- [ ] Text contrast ratio >= 4.5:1 for normal text
- [ ] Text contrast ratio >= 3:1 for large text
- [ ] Color not only indicator (e.g., errors have text)
- [ ] Dark mode has proper contrast

## Mobile Verification

### Responsive Design
- [ ] Page layout works on 320px width (mobile)
- [ ] Page layout works on 768px width (tablet)
- [ ] Page layout works on 1024px width (desktop)
- [ ] Touch targets at least 44x44px
- [ ] No horizontal scrolling needed

### Mobile Features
- [ ] Viewport meta tag present
- [ ] Mobile menu works (if implemented)
- [ ] Form inputs work on mobile
- [ ] Dark mode works on mobile
- [ ] Navigation accessible on mobile

## Final Checklist

### Pre-Launch
- [ ] All tests passing
- [ ] No console errors in production
- [ ] All endpoints responding correctly
- [ ] Database backups configured
- [ ] Monitoring and alerts configured
- [ ] Documentation complete and accurate

### Launch Day
- [ ] DNS updated for custom domain
- [ ] SSL certificate issued and active
- [ ] Redirect old URLs to new ones (if migrating)
- [ ] Announce launch to team/users
- [ ] Monitor for errors and performance issues

### Post-Launch
- [ ] User feedback collection setup
- [ ] Analytics tracking working
- [ ] Error tracking and alerts active
- [ ] Performance monitoring active
- [ ] Security scanning enabled
- [ ] Regular backups running

## Rollback Plan

If issues arise, be ready to:
1. [ ] Know how to revert to previous Vercel deployment
2. [ ] Have database backup available
3. [ ] Have communication plan for users
4. [ ] Have rollback procedure documented

---

## Troubleshooting Quick Reference

**Issue**: Port 3000 already in use
```bash
lsof -ti:3000 | xargs kill -9
```

**Issue**: Database connection refused
```bash
psql -c "SELECT version();"  # Test connection
brew services start postgresql@16  # macOS
```

**Issue**: npm dependencies not installed
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

**Issue**: Prisma client outdated
```bash
npm run db:generate
```

**Issue**: TypeScript errors
```bash
npx tsc --noEmit
```

**Issue**: Build fails
```bash
npm run build  # Local test
vercel logs   # Check Vercel logs
```

---

## Performance Benchmarks

Target metrics for success:

| Metric | Target | Current |
|--------|--------|---------|
| Lighthouse Score | 90+ | [ ] |
| Home Page LCP | < 2.5s | [ ] |
| API Response Time | < 200ms | [ ] |
| Database Query Time | < 100ms | [ ] |
| Build Time | < 2 min | [ ] |
| Deployment Time | < 5 min | [ ] |

---

**Verification Date**: ___________
**Verified By**: ___________
**Notes**: ___________________________________________________________

---

*Last updated: 2026-02-18*
