import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Rules & Best Practices",
  description: "Learn agent development best practices, security patterns, and OpenClaw architecture guidelines.",
  keywords: ["rules", "best practices", "guidelines", "security", "patterns"],
};

const categories = [
  "Getting Started",
  "Architecture",
  "Security",
  "Performance",
  "Patterns",
  "Advanced",
];

export default async function RulesPage({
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
      { content: { contains: search, mode: "insensitive" } },
    ];
  }

  const rules = await prisma.rule.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    take: 50,
  });

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container max-w-screen-2xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Rules & Best Practices</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Master agent development with comprehensive guides covering architecture, security, performance, and proven patterns.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search rules..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background"
              defaultValue={search || ""}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/rules"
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
                href={`/rules?category=${cat}`}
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

        {/* Rules Grid */}
        <div className="grid gap-6">
          {rules.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No rules found. Check back soon!
              </p>
            </div>
          ) : (
            rules.map((rule) => (
              <Link
                key={rule.id}
                href={`/rules/${rule.slug}`}
                className="group block p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {rule.title}
                  </h2>
                  <span className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">
                    {rule.category}
                  </span>
                </div>
                <p className="text-muted-foreground line-clamp-2">
                  {rule.content.substring(0, 200)}...
                </p>
                <div className="mt-4 flex items-center text-sm text-muted-foreground">
                  <span>{rule.viewCount} views</span>
                  <span className="mx-2">•</span>
                  <span>{new Date(rule.updatedAt).toLocaleDateString()}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Rules & Best Practices",
            description: "Agent development best practices and guidelines",
            url: "https://botb.cloud/rules",
            isPartOf: {
              "@type": "WebSite",
              name: "botb.cloud",
              url: "https://botb.cloud",
            },
          }),
        }}
      />
    </div>
  );
}
