import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Clock, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Workflows & Tutorials",
  description: "Production-ready workflows and tutorials for agent development and automation.",
  keywords: ["workflows", "tutorials", "guides", "automation", "patterns"],
};

const difficulties = ["Beginner", "Intermediate", "Advanced"];

export default async function WorkflowsPage({
  searchParams,
}: {
  searchParams: { difficulty?: string; search?: string };
}) {
  const difficulty = searchParams.difficulty;

  const where: any = {};
  if (difficulty) where.difficulty = difficulty;

  const workflows = await prisma.workflow.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    take: 50,
  });

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container max-w-screen-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Workflows & Tutorials</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mb-12">
          Learn production workflows with step-by-step guides and real-world examples.
        </p>

        {/* Difficulty Filter */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/workflows"
              className={`px-4 py-2 rounded-lg border transition-colors ${
                !difficulty
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              All Levels
            </Link>
            {difficulties.map((diff) => (
              <Link
                key={diff}
                href={`/workflows?difficulty=${diff}`}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  difficulty === diff
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {diff}
              </Link>
            ))}
          </div>
        </div>

        {/* Workflows Grid */}
        <div className="grid gap-6">
          {workflows.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Workflows coming soon!</p>
            </div>
          ) : (
            workflows.map((workflow) => (
              <Link
                key={workflow.id}
                href={`/workflows/${workflow.slug}`}
                className="group block p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {workflow.title}
                  </h2>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    workflow.difficulty === "Beginner"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                      : workflow.difficulty === "Intermediate"
                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
                  }`}>
                    {workflow.difficulty}
                  </span>
                </div>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {workflow.description}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{workflow.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    <span>{workflow.usecase}</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
