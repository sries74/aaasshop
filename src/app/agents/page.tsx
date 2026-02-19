import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Star, Code2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Agent Templates",
  description: "Ready-to-deploy agent configs and templates using state-of-the-art models.",
  keywords: ["agents", "templates", "configs", "AI", "automation"],
};

export default async function AgentsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const params = await searchParams;
  const category = params.category;
  const search = params.search;

  const where: any = {};
  if (category) where.category = category;
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  const agents = await prisma.agent.findMany({
    where,
    orderBy: { rating: "desc" },
    take: 50,
  });

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container max-w-screen-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Agent Templates</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mb-12">
          Deploy 15+ production-ready agents with optimized model configurations.
        </p>

        {/* Agents Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {agents.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">Agents coming soon!</p>
            </div>
          ) : (
            agents.map((agent) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.slug}`}
                className="group block p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {agent.name}
                  </h2>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{agent.rating.toFixed(1)}</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {agent.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {agent.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Code2 className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
