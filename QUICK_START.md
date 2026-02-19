# 🚀 Quick Start - Get botb.cloud Running in 30 Minutes

This is the fastest path from zero to deployed.

## The 5-Minute Local Test

```bash
# 1. Install dependencies (1 min)
npm install

# 2. Create environment file (30 sec)
cp .env.local.example .env.local
# Edit with your local PostgreSQL setup:
# DATABASE_URL="postgresql://localhost:5432/botb_cloud"
# NEXTAUTH_SECRET="dev-secret-min-32-characters-long"
# NEXTAUTH_URL="http://localhost:3000"

# 3. Setup database (1 min)
npm run db:push        # Create tables
npm run seed           # Add sample data

# 4. Start server (1 min)
npm run dev

# 5. Visit http://localhost:3000
```

**Done!** You now have a local website running.

## Deploy to Production (15 Minutes)

### Step 1: Push to GitHub (2 min)

```bash
git init
git add .
git commit -m "botb.cloud MVP"
git remote add origin https://github.com/YOUR-USERNAME/botb-cloud.git
git push -u origin main
```

### Step 2: Create GitHub OAuth App (3 min)

1. Go to https://github.com/settings/developers
2. Create "New OAuth App"
3. Set **Authorization callback URL** to `https://botb.cloud/api/auth/callback/github`
4. Copy **Client ID** and **Client Secret**

### Step 3: Create PostgreSQL Database (3 min)

Use **Railway.app** (free tier):
1. Sign up: https://railway.app
2. Create PostgreSQL database
3. Copy the connection string (looks like `postgresql://...`)

### Step 4: Deploy to Vercel (5 min)

1. Go to https://vercel.com
2. Click "Import Project" → "Import Git Repository"
3. Paste your GitHub repo URL
4. Add environment variables:

```
DATABASE_URL = <from Railway>
NEXTAUTH_URL = https://botb.cloud
NEXTAUTH_SECRET = <run: openssl rand -base64 32>
GITHUB_ID = <from GitHub OAuth app>
GITHUB_SECRET = <from GitHub OAuth app>
```

5. Click "Deploy"

### Step 5: Run Migrations (2 min)

Once deployed:
```bash
# Pull env from Vercel
vercel env pull

# Run migrations on production database
npm run db:push
npm run seed
```

**Done!** Your site is live at `https://botb.cloud` 🎉

## The Essential Files You Need to Know

| File | Purpose |
|------|---------|
| `package.json` | Dependencies & scripts |
| `src/app/` | Pages and routes |
| `src/app/api/` | API endpoints |
| `prisma/schema.prisma` | Database structure |
| `.env.local` | Local secrets (dev only) |
| `next.config.ts` | Next.js configuration |

## Key Commands

```bash
# Development
npm run dev              # Start local server at :3000
npm run build            # Build for production

# Database
npm run db:push          # Create/update tables
npm run db:migrate       # Create migration
npm run db:studio        # Prisma visual editor
npm run seed             # Add sample data

# Code quality
npm run lint             # Check code style
npx tsc --noEmit         # Check TypeScript
```

## Architecture at a Glance

```
User Request
    ↓
Next.js Router
    ↓
API Routes / Pages
    ↓
Prisma ORM
    ↓
PostgreSQL Database
```

## What's Included

✅ **Frontend**
- Next.js 15 App Router
- React 19
- Tailwind CSS with dark mode
- Responsive mobile design

✅ **Backend**
- REST API routes
- Prisma ORM for type-safe queries
- NextAuth.js for GitHub OAuth

✅ **Database**
- PostgreSQL schema
- 11 models (Users, Rules, Skills, Workflows, Agents, etc.)
- Seed data included

✅ **SEO & Performance**
- Metadata on every page
- JSON-LD structured data
- Sitemap & robots.txt
- Tailored for Lighthouse 90+

✅ **Documentation**
- SETUP.md - Detailed local setup
- DEPLOYMENT.md - Production guide
- VERIFICATION_CHECKLIST.md - Testing guide
- BUILD_SUMMARY.md - What was built

## Pages You Get

| URL | Purpose |
|-----|---------|
| `/` | Landing page |
| `/rules` | Best practices collection |
| `/skills` | Tools & extensions |
| `/workflows` | Tutorials & patterns |
| `/agents` | Ready-to-deploy templates |
| `/competition` | Leaderboard |
| `/dashboard` | User authenticated area |
| `/auth/signin` | GitHub login |

## Sample Data Included

- 2 Rules (Architecture, Security)
- 2 Skills (Web Scraping, Database Optimization)
- 2 Workflows (Beginner & Advanced)
- 2 Agents (Content Creator, Research Assistant)
- 1 Competition with leaderboard

## Security Baked In

✅ SQL injection protection (Prisma ORM)
✅ CSRF protection (NextAuth.js)
✅ Environment variable secrets
✅ HTTPS enforced
✅ Security headers configured
✅ Rate limiting ready

## Performance Optimized

✅ Image optimization
✅ Code splitting
✅ Database indexes
✅ Static generation where possible
✅ Edge caching configured

## Authentication Flow

```
User clicks "Sign In"
    ↓
Redirects to GitHub OAuth
    ↓
User authorizes app
    ↓
GitHub redirects back with code
    ↓
NextAuth exchanges code for token
    ↓
User created/logged in
    ↓
Session stored in PostgreSQL
    ↓
User redirected to dashboard
```

## If Something Goes Wrong

### Database connection error
```bash
# Check PostgreSQL is running
psql -c "SELECT version();"

# Verify DATABASE_URL in .env.local
echo $DATABASE_URL
```

### npm install fails
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Port 3000 in use
```bash
kill $(lsof -ti:3000)
npm run dev
```

### TypeScript errors
```bash
npx tsc --noEmit
npm run db:generate
```

See **SETUP.md** for more troubleshooting.

## Next: Advanced Topics

Once you have it running locally:

1. **Add more content**: Populate Rules, Skills, Workflows, Agents
2. **Create admin panel**: For content management
3. **Add Stripe**: For Pro/Team tier payments
4. **Advanced search**: Integrate Meilisearch
5. **Real-time updates**: WebSocket for leaderboard
6. **Email system**: Notifications & verification
7. **Mobile app**: React Native version

See **BUILD_SUMMARY.md** for roadmap.

## Support

| Issue | See |
|-------|-----|
| Local setup problems | **SETUP.md** |
| Deployment issues | **DEPLOYMENT.md** |
| Architecture questions | **BUILD_SUMMARY.md** |
| Testing/verification | **VERIFICATION_CHECKLIST.md** |
| General questions | **README.md** |

## One-Liner Deployment

```bash
# If you already have everything configured:
npm run build && vercel --prod
```

## Success Indicators

You're done when you see:

✅ Website loads at localhost:3000 (dev)
✅ Website loads at botb.cloud (prod)
✅ Can sign in with GitHub
✅ Database has sample content
✅ Pages are responsive (mobile works)
✅ Dark mode toggle works
✅ No console errors

## Recommended Next Steps

1. **Read SETUP.md** - Full local development guide
2. **Test pages locally** - Visit all 7 main pages
3. **Test authentication** - Sign in with GitHub
4. **Read DEPLOYMENT.md** - Before going live
5. **Use VERIFICATION_CHECKLIST.md** - Before declaring done

---

**⏱️ Total Time to Launch**: ~45 minutes
- Setup: 5 min
- Database: 5 min
- GitHub OAuth: 5 min
- Vercel Deploy: 5 min
- Migrations: 2 min
- Testing: 10 min
- DNS/Domain: 7 min

Let's go! 🚀

---

*Last updated: 2026-02-18*
