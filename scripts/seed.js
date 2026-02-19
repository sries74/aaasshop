const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create sample rules
  const rules = await Promise.all([
    prisma.rule.create({
      data: {
        title: "Agent Architecture Fundamentals",
        slug: "agent-architecture-fundamentals",
        content: `
        # Agent Architecture Fundamentals

        Learn the core principles of building scalable, maintainable AI agents.

        ## Key Concepts
        
        1. **Modularity** - Break agents into focused, reusable components
        2. **State Management** - Handle agent memory and context effectively
        3. **Error Handling** - Graceful degradation and retry mechanisms
        4. **Performance** - Optimize for latency and throughput

        ## Best Practices

        - Use clear separation of concerns
        - Implement proper logging and monitoring
        - Design for testability from the start
        - Document decision rationale
        `,
        category: "Architecture",
        seoKeywords: ["architecture", "design", "patterns", "agents"],
        featured: true,
      },
    }),
    prisma.rule.create({
      data: {
        title: "Security Hardening Checklist",
        slug: "security-hardening-checklist",
        content: `
        # Security Hardening Checklist

        Essential security measures for production AI agents.

        ## Checklist

        - [ ] Input validation on all endpoints
        - [ ] Rate limiting implemented
        - [ ] CSRF protection enabled
        - [ ] Sensitive data encrypted at rest
        - [ ] API keys rotated regularly
        - [ ] Audit logging configured
        - [ ] Access control lists verified
        - [ ] Dependencies up to date

        ## Resources
        
        - OWASP Top 10
        - CWE Coverage
        - Security best practices guide
        `,
        category: "Security",
        seoKeywords: ["security", "hardening", "checklist", "protection"],
        featured: true,
      },
    }),
  ]);

  // Create sample skills
  const skills = await Promise.all([
    prisma.skill.create({
      data: {
        title: "Web Scraping with Cheerio",
        slug: "web-scraping-cheerio",
        description: "Extract data from websites efficiently",
        content: `# Web Scraping with Cheerio\n\nLearn to scrape structured web data.`,
        code: `const cheerio = require('cheerio');\nconst axios = require('axios');\n\nasync function scrape(url) {\n  const response = await axios.get(url);\n  const $ = cheerio.load(response.data);\n  return $('h1').text();\n}`,
        author: "Community",
        category: "Integration",
        rating: 4.8,
        downloads: 1250,
        tags: ["scraping", "web", "data"],
        featured: true,
      },
    }),
    prisma.skill.create({
      data: {
        title: "Database Query Optimization",
        slug: "database-optimization",
        description: "Write fast, efficient database queries",
        content: `# Database Optimization\n\nMaster query performance techniques.`,
        code: `SELECT * FROM users\nWHERE status = 'active'\nINDEX (status, created_at)\nORDER BY created_at DESC;`,
        author: "Team",
        category: "Advanced",
        rating: 4.6,
        downloads: 890,
        tags: ["database", "performance", "sql"],
        featured: true,
      },
    }),
  ]);

  // Create sample workflows
  const workflows = await Promise.all([
    prisma.workflow.create({
      data: {
        title: "Building Your First Agent",
        slug: "first-agent-tutorial",
        description: "Step-by-step guide to creating a simple but powerful AI agent",
        steps: JSON.stringify([
          { step: 1, title: "Setup Environment", duration: 5 },
          { step: 2, title: "Create Agent Structure", duration: 10 },
          { step: 3, title: "Add Core Logic", duration: 15 },
          { step: 4, title: "Test Thoroughly", duration: 10 },
        ]),
        usecase: "Learning",
        difficulty: "Beginner",
        estimatedTime: 40,
        tags: ["beginner", "tutorial", "agents"],
        featured: true,
      },
    }),
    prisma.workflow.create({
      data: {
        title: "Deploying Agents to Production",
        slug: "production-deployment",
        description: "Deploy your agents safely and reliably to production",
        steps: JSON.stringify([
          { step: 1, title: "Prepare for Deployment", duration: 15 },
          { step: 2, title: "Setup Monitoring", duration: 20 },
          { step: 3, title: "Deploy to Staging", duration: 15 },
          { step: 4, title: "Verify and Promote", duration: 10 },
        ]),
        usecase: "Production",
        difficulty: "Advanced",
        estimatedTime: 60,
        tags: ["deployment", "production", "monitoring"],
        featured: true,
      },
    }),
  ]);

  // Create sample agents
  const agents = await Promise.all([
    prisma.agent.create({
      data: {
        name: "Content Creator Pro",
        slug: "content-creator-pro",
        description: "Advanced agent for generating high-quality marketing content",
        code: `const agent = new Agent({
  name: "ContentCreator",
  model: "moonshot/kimi-k2.5",
  systemPrompt: "You are an expert content creator..."
});`,
        modelConfig: JSON.stringify({
          model: "moonshot/kimi-k2.5",
          temperature: 0.7,
          maxTokens: 2000,
        }),
        author: "botb.cloud",
        tags: ["content", "marketing", "writing"],
        downloads: 340,
        rating: 4.9,
        category: "Content",
        featured: true,
      },
    }),
    prisma.agent.create({
      data: {
        name: "Research Assistant",
        slug: "research-assistant",
        description: "Agent for comprehensive research and data analysis",
        code: `const agent = new Agent({
  name: "Researcher",
  model: "moonshot/kimi-k2.5",
  tools: ["search", "analyze", "summarize"]
});`,
        modelConfig: JSON.stringify({
          model: "moonshot/kimi-k2.5",
          temperature: 0.5,
          maxTokens: 3000,
        }),
        author: "botb.cloud",
        tags: ["research", "analysis", "data"],
        downloads: 280,
        rating: 4.7,
        category: "Research",
        featured: true,
      },
    }),
  ]);

  // Create sample competition
  const competition = await prisma.competition.create({
    data: {
      name: "Agent Battle Arena Season 1",
      description: "Compete with the best agent builders and showcase your skills",
      startDate: new Date("2026-02-01"),
      endDate: new Date("2026-03-01"),
      status: "active",
    },
  });

  console.log("✅ Seeding completed!");
  console.log(`
Created:
- ${rules.length} Rules
- ${skills.length} Skills
- ${workflows.length} Workflows
- ${agents.length} Agents
- 1 Competition
  `);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
