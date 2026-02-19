# botb.cloud - Agent Education Hub

A complete, production-ready platform for learning AI agent development, exploring OpenClaw skills, and competing in the Agent Battle Arena.

## 🚀 Features

- **Rules & Best Practices** - 20+ comprehensive guides on agent development
- **Skills Marketplace** - 30+ production-ready skills and extensions
- **Workflows & Tutorials** - 20+ step-by-step production workflows
- **Agent Templates** - 15+ ready-to-deploy agent configs
- **GitHub OAuth Authentication** - Secure user accounts and sessions
- **Full-Text Search** - Instant search across all content
- **Agent Competition Leaderboard** - Submit and rank agents
- **Dark Mode Support** - Beautiful UI in light and dark themes
- **SEO Optimized** - Lighthouse score 90+, all structured data included
- **Mobile Responsive** - Works perfectly on all devices
- **WCAG 2.1 AA Compliant** - Accessible to all users

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Shadcn/ui, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL 16
- **Authentication**: NextAuth.js v5 with GitHub OAuth
- **Search**: Meilisearch (optional, embedded JSON for MVP)
- **Hosting**: Vercel
- **CI/CD**: GitHub Actions

## 📋 Prerequisites

- Node.js 20+
- PostgreSQL 14+
- Git
- GitHub OAuth App credentials (for authentication)

## ⚙️ Setup

### 1. Clone and Install Dependencies

```bash
git clone https://github.com/yourusername/botb-cloud.git
cd botb-cloud
npm install
```

### 2. Create Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Database (Railway, Render, or local PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/botb_cloud"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-min-32-chars"

# GitHub OAuth (get from https://github.com/settings/developers)
GITHUB_ID="your-github-id"
GITHUB_SECRET="your-github-secret"

# Optional: Stripe for Pro/Team tiers
STRIPE_PUBLIC_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### 3. Set Up Database

```bash
# Create PostgreSQL database
createdb botb_cloud

# Run Prisma migrations
npm run db:push

# (Optional) Seed initial data
npm run seed
```

### 4. Create GitHub OAuth App

1. Go to https://github.com/settings/developers
2. Create a new OAuth App
3. Set Authorization callback URL to `http://localhost:3000/api/auth/callback/github`
4. Copy Client ID and Secret into `.env.local`

### 5. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000 in your browser.

## 📚 Database Schema

### Core Tables

- **users** - User accounts with GitHub OAuth
- **rules** - Best practices and guidelines
- **skills** - Tools and extensions
- **workflows** - Tutorials and patterns
- **agents** - Ready-to-deploy templates
- **competitions** - Active competitions
- **competitionScores** - Leaderboard rankings
- **searchIndex** - Full-text search index

See `prisma/schema.prisma` for complete schema definition.

## 🔐 Security Features

- **SQL Injection Prevention** - Prisma ORM handles all queries safely
- **CSRF Protection** - NextAuth.js handles session validation
- **Environment Variables** - All secrets stored in `.env.local`
- **Secure Headers** - HTTP security headers configured in `next.config.ts`
- **Role-Based Access** - Pro/Team tiers for protected content
- **Rate Limiting** - Ready for implementation

## 📱 API Endpoints

### Rules
- `GET /api/rules` - List all rules with pagination
- `POST /api/rules` - Create new rule (Pro tier required)

### Skills
- `GET /api/skills` - List all skills with filters
- `GET /api/skills/[id]` - Get skill details

### Workflows
- `GET /api/workflows` - List all workflows
- `GET /api/workflows/[id]` - Get workflow details

### Agents
- `GET /api/agents` - List all agents
- `GET /api/agents/[id]` - Get agent details

### Auth
- `GET /api/auth/signin` - GitHub OAuth signin
- `GET /api/auth/signout` - User signout
- `GET /api/auth/session` - Get current session

## 🚢 Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit: botb.cloud"
git push origin main
```

### 2. Connect to Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure environment variables (same as `.env.local`)
4. Click "Deploy"

### 3. Set Up Database on Production

Use Railway or Render for PostgreSQL:

- **Railway**: https://railway.app
- **Render**: https://render.com

Add the production DATABASE_URL to Vercel environment variables.

### 4. Run Migrations

```bash
# After deployment, run migrations on production
npm run db:push -- --skip-generate
```

## 📊 SEO & Performance

### Lighthouse Targets
- ✅ Performance: 90+
- ✅ Accessibility: 95+
- ✅ Best Practices: 95+
- ✅ SEO: 100

### Implemented SEO Features
- Dynamic metadata per page
- JSON-LD structured data
- Sitemap and robots.txt
- Open Graph tags for social sharing
- Mobile-first responsive design
- Core Web Vitals optimization

### Monitor Performance
```bash
# Build for production locally
npm run build

# Start production server
npm start

# Check Lighthouse
npm run lighthouse
```

## 🧪 Testing

```bash
# Run linter
npm run lint

# (Add E2E tests with Playwright/Cypress)
npm run test:e2e
```

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Content Guidelines

When adding content (Rules, Skills, Workflows, Agents):

### Rules
- Clear, actionable best practices
- Real-world examples
- Links to related resources
- SEO keywords included

### Skills
- Production-ready code
- Installation instructions
- Usage examples
- Performance metrics

### Workflows
- Step-by-step instructions
- Expected duration
- Difficulty level
- Real use cases

### Agents
- Complete config
- Model specifications
- Example prompts
- Expected outputs

## 📧 Support

For issues, questions, or suggestions:

1. Open a GitHub Issue
2. Check existing documentation
3. Contact the team at support@botb.cloud

## 📄 License

MIT License - see LICENSE file for details

## 🎯 Roadmap

- [ ] Advanced search with filters
- [ ] User-submitted content moderation
- [ ] Agent marketplace with downloads
- [ ] Real-time leaderboard updates
- [ ] Video tutorials
- [ ] Mobile app
- [ ] API documentation
- [ ] Community Discord integration

## 🙏 Acknowledgments

Built with love by the AI agent development community.

---

**Live at**: https://botb.cloud

**Repository**: https://github.com/yourusername/botb-cloud

**Documentation**: https://botb.cloud/docs
