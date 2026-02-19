import { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const rule = await prisma.rule.findUnique({
    where: { slug: params.slug },
  });

  if (!rule) return {};

  return {
    title: rule.title,
    description: rule.content.substring(0, 160),
    keywords: rule.seoKeywords,
    openGraph: {
      title: rule.title,
      description: rule.content.substring(0, 160),
      type: "article",
      url: `https://botb.cloud/rules/${rule.slug}`,
    },
  };
}

export async function generateStaticParams() {
  const rules = await prisma.rule.findMany({
    select: { slug: true },
  });
  return rules.map((rule) => ({ slug: rule.slug }));
}

export default async function RuleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const rule = await prisma.rule.findUnique({
    where: { slug: params.slug },
  });

  if (!rule) notFound();

  // Increment view count
  await prisma.rule.update({
    where: { id: rule.id },
    data: { viewCount: { increment: 1 } },
  });

  return (
    <article className="min-h-screen bg-background py-12 md:py-20">
      <div className="container max-w-screen-xl">
        {/* Navigation */}
        <Link
          href="/rules"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Rules
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-muted text-sm font-medium">
              {rule.category}
            </span>
            <span className="text-sm text-muted-foreground">
              {new Date(rule.updatedAt).toLocaleDateString()}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{rule.title}</h1>
          <div className="text-muted-foreground">
            {rule.viewCount} views
          </div>
        </header>

        {/* Content */}
        <div className="prose prose-invert max-w-3xl">
          <div className="bg-muted/50 rounded-lg p-8 prose-invert prose-pre:bg-black prose-pre:border prose-pre:border-border">
            {rule.content.split('\n').map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </div>

        {/* Related */}
        <div className="mt-16 pt-8 border-t border-border">
          <h2 className="text-2xl font-bold mb-6">Related Rules</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {/* Similar rules component would go here */}
          </div>
        </div>
      </div>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: rule.title,
            description: rule.content.substring(0, 160),
            keywords: rule.seoKeywords,
            url: `https://botb.cloud/rules/${rule.slug}`,
            datePublished: rule.createdAt,
            dateModified: rule.updatedAt,
            author: {
              "@type": "Organization",
              name: "botb.cloud",
            },
          }),
        }}
      />
    </article>
  );
}
