import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let rules: { slug: string; updatedAt: Date }[] = [];
  let skills: { slug: string; updatedAt: Date }[] = [];
  let workflows: { slug: string; updatedAt: Date }[] = [];
  let agents: { slug: string; updatedAt: Date }[] = [];

  try {
    [rules, skills, workflows, agents] = await Promise.all([
      prisma.rule.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.skill.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.workflow.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.agent.findMany({ select: { slug: true, updatedAt: true } }),
    ]);
  } catch {
    // DB unavailable at build time - return static routes only
  }

  const baseUrl = "https://botb.cloud";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/rules`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/skills`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/workflows`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/competition`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const rulesRoutes = rules.map((rule) => ({
    url: `${baseUrl}/rules/${rule.slug}`,
    lastModified: rule.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const skillsRoutes = skills.map((skill) => ({
    url: `${baseUrl}/skills/${skill.slug}`,
    lastModified: skill.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const workflowsRoutes = workflows.map((workflow) => ({
    url: `${baseUrl}/workflows/${workflow.slug}`,
    lastModified: workflow.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const agentsRoutes = agents.map((agent) => ({
    url: `${baseUrl}/agents/${agent.slug}`,
    lastModified: agent.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...rulesRoutes,
    ...skillsRoutes,
    ...workflowsRoutes,
    ...agentsRoutes,
  ];
}
