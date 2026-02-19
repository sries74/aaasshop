import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Star, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "Skills Marketplace",
  description: "Discover and download production-ready OpenClaw skills and extensions.",
  keywords: ["skills", "marketplace", "extensions", "tools", "community"],
};

const categories = ["Core", "Integration", "Advanced", "Community"];

export default async function SkillsPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string };
}) {
  const category = searchParams.category;
  const search = searchParams.search;

  const where: any = {};
  if (category) where.category = category;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  const skills = await prisma.skill.findMany({
    where,
    orderBy: { downloads: "desc" },
    take: 50,
  });

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container max-w-screen-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Skills Marketplace</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mb-12">
          Explore 30+ production-ready skills and community extensions for OpenClaw.
        </p>

        {/* Filters */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/skills"
              className={`px-4 py-2 rounded-lg border transition-colors ${
                !category
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/skills?category=${cat}`}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  category === cat
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {skills.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">Skills coming soon!</p>
            </div>
          ) : (
            skills.map((skill) => (
              <Link
                key={skill.id}
                href={`/skills/${skill.slug}`}
                className="group block p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all"
              >
                <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {skill.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {skill.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{skill.rating.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Download className="h-4 w-4" />
                      <span className="text-sm">{skill.downloads}</span>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-muted">{skill.category}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
