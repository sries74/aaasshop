# Local Development Setup

Complete guide to setting up botb.cloud for local development.

## Prerequisites

- Node.js 20+ ([download](https://nodejs.org))
- PostgreSQL 14+ ([download](https://www.postgresql.org/download))
- Git ([download](https://git-scm.com))
- GitHub account
- VS Code or your favorite editor

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/botb-cloud.git
cd botb-cloud
```

### 2. Install Dependencies

```bash
npm install

# If you encounter peer dependency warnings:
npm install --legacy-peer-deps
```

### 3. Create Environment File

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your local configuration:

```env
# Database - Local PostgreSQL
DATABASE_URL="postgresql://localhost:5432/botb_cloud"

# NextAuth Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-development-secret-key-min-32-chars"

# GitHub OAuth - Get from https://github.com/settings/developers
GITHUB_ID="your-github-id"
GITHUB_SECRET="your-github-secret"

# Optional - Stripe (for payment features)
STRIPE_PUBLIC_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
```

### 4. Set Up PostgreSQL

#### On macOS (with Homebrew)

```bash
# Install PostgreSQL
brew install postgresql@16

# Start PostgreSQL service
brew services start postgresql@16

# Create development database
createdb botb_cloud

# Verify connection
psql botb_cloud -c "SELECT version();"
```

#### On Ubuntu/Debian

```bash
# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Start PostgreSQL
sudo service postgresql start

# Create development database
sudo -u postgres createdb botb_cloud

# Create user (optional)
sudo -u postgres psql -c "CREATE USER botb WITH ENCRYPTED PASSWORD 'password';"
```

#### On Windows

1. Download and install PostgreSQL from https://www.postgresql.org/download/windows
2. Choose port 5432 (default)
3. Remember the password for `postgres` user
4. Create database using pgAdmin or psql:

```bash
psql -U postgres
CREATE DATABASE botb_cloud;
\q
```

### 5. Initialize Prisma

```bash
# Generate Prisma Client
npm run db:generate

# Run migrations (creates tables)
npm run db:push

# Optional: Open Prisma Studio to view data
npm run db:studio
```

### 6. Create GitHub OAuth App

For local testing:

1. Go to https://github.com/settings/developers
2. Click "New OAuth App"
3. Fill in:
   - **Application name**: `botb-cloud-dev`
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Copy **Client ID** and **Client Secret**
5. Update `.env.local`:

```env
GITHUB_ID="your-client-id"
GITHUB_SECRET="your-client-secret"
```

### 7. Seed Database with Sample Data

```bash
npm run seed
```

This creates:
- 2 sample rules
- 2 sample skills
- 2 sample workflows
- 2 sample agents
- 1 sample competition

### 8. Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000 in your browser.

## Development Workflow

### Running the Server

```bash
# Start development server with hot reload
npm run dev

# Server runs at http://localhost:3000
```

### Database Management

```bash
# View and edit data in Prisma Studio
npm run db:studio

# Create a new migration after schema changes
npm run db:migrate

# Generate Prisma Client after schema changes
npm run db:generate

# Push schema changes to database
npm run db:push
```

### Code Quality

```bash
# Run ESLint
npm run lint

# Fix linting issues
npm run lint -- --fix

# Build for production (test locally)
npm run build

# Start production build
npm start
```

## Project Structure

```
botb-cloud/
├── src/
│   ├── app/                  # Next.js app directory
│   │   ├── page.tsx         # Home page
│   │   ├── layout.tsx       # Root layout
│   │   ├── globals.css      # Global styles
│   │   ├── api/             # API routes
│   │   │   ├── rules/       # Rules API
│   │   │   ├── skills/      # Skills API
│   │   │   ├── workflows/   # Workflows API
│   │   │   ├── agents/      # Agents API
│   │   │   └── auth/        # Auth endpoints
│   │   ├── rules/           # Rules pages
│   │   ├── skills/          # Skills pages
│   │   ├── workflows/       # Workflows pages
│   │   ├── agents/          # Agents pages
│   │   ├── competition/     # Competition/leaderboard
│   │   ├── dashboard/       # User dashboard
│   │   └── auth/            # Auth pages
│   ├── components/          # React components
│   │   ├── navbar.tsx
│   │   ├── footer.tsx
│   │   └── mode-toggle.tsx
│   ├── lib/                 # Utilities
│   │   ├── auth.ts          # NextAuth config
│   │   └── prisma.ts        # Prisma client
│   └── utils/               # Helper functions
├── prisma/
│   └── schema.prisma        # Database schema
├── public/                  # Static assets
│   └── robots.txt
├── scripts/
│   └── seed.js              # Database seeding script
├── next.config.ts           # Next.js config
├── tailwind.config.ts       # Tailwind config
├── tsconfig.json            # TypeScript config
├── .env.local               # Local environment
├── README.md                # Project README
├── SETUP.md                 # This file
├── DEPLOYMENT.md            # Deployment guide
└── package.json             # Dependencies
```

## Common Tasks

### Add a New Rule

1. Add to database via Prisma Studio:
   ```bash
   npm run db:studio
   ```
2. Or via API:
   ```bash
   curl -X POST http://localhost:3000/api/rules \
     -H "Content-Type: application/json" \
     -d '{
       "title": "My Rule",
       "slug": "my-rule",
       "content": "Content...",
       "category": "Architecture",
       "seoKeywords": ["keyword1", "keyword2"]
     }'
   ```

### Modify Prisma Schema

1. Edit `prisma/schema.prisma`
2. Run `npm run db:migrate` to create a migration
3. Run `npm run db:push` to apply changes
4. Run `npm run db:generate` to regenerate Prisma client

### Test Authentication

1. Click "Sign In" on the website
2. Click "Sign in with GitHub"
3. Authorize the application
4. You'll be redirected to the dashboard

### Debug Database

```bash
# Connect to PostgreSQL directly
psql botb_cloud

# View tables
\dt

# Query data
SELECT * FROM "Rule";

# Exit
\q
```

## Troubleshooting

### "DATABASE_URL not set"

```bash
# Verify .env.local exists and has DATABASE_URL
cat .env.local

# Ensure PostgreSQL is running
psql -c "SELECT version();"

# Recreate .env.local from example
cp .env.local.example .env.local
```

### PostgreSQL connection refused

```bash
# Check if PostgreSQL is running
psql -c "SELECT version();"

# If not running:
# macOS:
brew services start postgresql@16

# Ubuntu:
sudo service postgresql start

# Windows: Use pgAdmin to start
```

### Prisma client not found

```bash
npm run db:generate
npm install
```

### Port 3000 already in use

```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### GitHub OAuth errors

1. Verify GitHub app is created
2. Check Client ID and Secret in `.env.local`
3. Verify callback URL matches: `http://localhost:3000/api/auth/callback/github`
4. Restart dev server after changes

### Build errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## Performance Tips

1. **Enable Fast Refresh**: Already configured in dev mode
2. **Use Prisma Studio**: Visualize data relationships
3. **Check database indexes**: Add indexes for frequently queried fields
4. **Monitor API response times**: Use browser DevTools Network tab

## Testing

```bash
# Run linter
npm run lint

# Build for production
npm run build

# Start production build
npm start
```

## Useful Commands Reference

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint
npm run db:generate      # Generate Prisma Client
npm run db:push          # Sync schema with database
npm run db:migrate       # Create migration
npm run db:studio        # Open Prisma Studio
npm run seed             # Seed database with sample data
```

## Next Steps

1. [Read the README](./README.md) for project overview
2. [Check DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment
3. Explore the codebase and understand the architecture
4. Start building features!

## Getting Help

- Check [Next.js documentation](https://nextjs.org/docs)
- Check [Prisma documentation](https://www.prisma.io/docs)
- Check [NextAuth.js documentation](https://next-auth.js.org)
- Open an issue on GitHub

Happy coding! 🚀
