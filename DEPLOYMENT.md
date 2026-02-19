# Deployment Guide for botb.cloud

This guide covers deploying botb.cloud to production on Vercel with a PostgreSQL database.

## Prerequisites

- GitHub account with repository
- Vercel account
- PostgreSQL database (Railway, Render, or similar)
- GitHub OAuth app credentials
- Stripe account (optional, for payment processing)

## Step 1: Prepare Your Repository

### 1. Initialize Git (if not already done)

```bash
cd botb-cloud
git init
git add .
git commit -m "Initial commit: botb.cloud foundation"
```

### 2. Create GitHub Repository

1. Go to https://github.com/new
2. Name it `botb-cloud`
3. Add description: "Agent Education Hub"
4. Click "Create repository"

### 3. Push to GitHub

```bash
git remote add origin https://github.com/yourusername/botb-cloud.git
git branch -M main
git push -u origin main
```

## Step 2: Set Up PostgreSQL Database

### Option A: Railway.app (Recommended)

1. Go to https://railway.app
2. Create new project
3. Add PostgreSQL
4. Copy connection string (looks like `postgresql://user:pass@host:port/db`)
5. Name: `botb_cloud_prod`

### Option B: Render.com

1. Go to https://render.com
2. Create new PostgreSQL database
3. Copy connection string
4. Note: Render has limited free tier

### Option C: Local Development

For testing locally, use local PostgreSQL:

```bash
createdb botb_cloud
```

Then set `DATABASE_URL="postgresql://localhost/botb_cloud"`

## Step 3: Create GitHub OAuth App

1. Go to https://github.com/settings/developers
2. Click "New OAuth App"
3. Fill in details:
   - Application name: `botb.cloud`
   - Homepage URL: `https://botb.cloud`
   - Authorization callback URL: `https://botb.cloud/api/auth/callback/github`
4. Copy **Client ID** and **Client Secret**

For local development:
- Authorization callback URL: `http://localhost:3000/api/auth/callback/github`

## Step 4: Deploy to Vercel

### 1. Connect GitHub to Vercel

1. Go to https://vercel.com
2. Click "Import Project"
3. Select "Import Git Repository"
4. Paste your GitHub repo URL
5. Click "Import"

### 2. Set Environment Variables

In Vercel dashboard, go to Settings → Environment Variables and add:

```
DATABASE_URL = postgresql://...         # Your PostgreSQL connection string
NEXTAUTH_URL = https://botb.cloud       # Your production domain
NEXTAUTH_SECRET = <generate-random-key> # Run: openssl rand -base64 32
GITHUB_ID = <your-github-id>
GITHUB_SECRET = <your-github-secret>
STRIPE_PUBLIC_KEY = pk_live_...         # Optional, for payments
STRIPE_SECRET_KEY = sk_live_...         # Optional, for payments
```

### 3. Generate NEXTAUTH_SECRET

```bash
openssl rand -base64 32
# or
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Deploy

1. Click "Deploy"
2. Vercel will build and deploy automatically
3. Wait for deployment to complete (~3-5 minutes)

### 5. Run Database Migrations

After first deployment:

```bash
# Via Vercel CLI
vercel env pull
npm run db:push
npm run seed

# or via Vercel dashboard
# -> Functions -> Manage Environment Variables
# -> Create a new deployment with migrations
```

## Step 5: Post-Deployment Verification

### 1. Check Website

- Visit https://botb.cloud
- Verify all pages load
- Test sign in with GitHub
- Check database connectivity

### 2. Verify SEO

```bash
# Check sitemap
curl https://botb.cloud/sitemap.xml

# Check robots.txt
curl https://botb.cloud/robots.txt

# Run Lighthouse
npm run lighthouse
```

### 3. Test Authentication

1. Click "Sign In"
2. Authorize with GitHub
3. Create account
4. Verify email verification works (if configured)

## Step 6: Configure Domain

### 1. Add Custom Domain

1. Go to Vercel project settings
2. Domains tab
3. Add domain `botb.cloud`
4. Follow DNS configuration instructions

### 2. DNS Setup

Update your domain registrar to point to Vercel:

For most registrars (update DNS records):
- Type: CNAME
- Name: `@` or leave blank
- Value: `cname.vercel-dns.com`

### 3. SSL Certificate

Vercel automatically provisions Let's Encrypt SSL for your domain.

## Step 7: Set Up Monitoring

### 1. Enable Analytics

In Vercel dashboard:
- Analytics tab
- Enable Web Analytics

### 2. Configure Alerts

Set up alerts for:
- Build failures
- Deployment errors
- High error rates

### 3. Monitor Database

For Railway/Render:
- Monitor connection pool
- Check query performance
- Set up alerts for slow queries

## Step 8: Populate with Content

### 1. Seed Database

```bash
# Via Vercel CLI
vercel env pull
npm run seed

# or manually in Vercel Functions
# Create a one-time function to seed
```

### 2. Create Rules

Via the admin panel or direct database:

```sql
INSERT INTO "Rule" (title, slug, content, category, "seoKeywords")
VALUES (
  'Your Rule Title',
  'your-rule-slug',
  'Your content...',
  'Architecture',
  ARRAY['keyword1', 'keyword2']
);
```

### 3. Populate Skills, Workflows, Agents

Use the seed script or populate manually via database.

## Step 9: Continuous Integration

### 1. GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@main
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### 2. Get Vercel Tokens

1. Go to https://vercel.com/account/tokens
2. Create new token
3. Add to GitHub Secrets: `VERCEL_TOKEN`

## Troubleshooting

### Database Connection Errors

```bash
# Test connection
psql <DATABASE_URL>

# Check environment variables
vercel env pull
echo $DATABASE_URL
```

### Authentication Issues

- Verify GitHub OAuth app is configured
- Check callback URLs match
- Ensure NEXTAUTH_SECRET is set correctly

### Build Failures

```bash
# Check build logs
vercel logs

# Build locally to debug
npm run build

# Check for TypeScript errors
npx tsc --noEmit
```

## Performance Optimization

### 1. Enable Edge Caching

In `next.config.ts`:

```typescript
headers: async () => {
  return [
    {
      source: "/api/rules",
      headers: [
        {
          key: "Cache-Control",
          value: "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      ],
    },
  ];
};
```

### 2. Database Query Optimization

- Add indexes on frequently queried fields
- Use pagination (20-50 items per page)
- Cache expensive queries

### 3. CDN Configuration

Vercel automatically uses Vercel Edge Network for:
- Static assets
- API responses (with appropriate cache headers)
- Server-side rendered pages

## Monitoring & Maintenance

### Daily Checks

- Website uptime monitoring (use UptimeRobot)
- Database performance
- Error tracking (use Sentry or similar)

### Weekly Tasks

- Review analytics
- Check for failed deployments
- Monitor database growth

### Monthly Tasks

- Update dependencies
- Security patches
- Performance optimization review

## Rollback Procedures

To rollback to a previous version:

```bash
# Via Vercel CLI
vercel rollback

# or via dashboard
# Deployments tab → Select previous version → Promote to Production
```

## Support

For issues:
- Check Vercel documentation: https://vercel.com/docs
- Check NextAuth.js docs: https://next-auth.js.org
- Check Prisma docs: https://www.prisma.io/docs
