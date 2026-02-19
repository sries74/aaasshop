import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isRateLimited } from "@/lib/ratelimit";

const rulesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const parsed = rulesQuerySchema.safeParse(Object.fromEntries(searchParams));
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid parameters", details: parsed.error.errors },
        { status: 400 }
      );
    }
    const { page, limit } = parsed.data;

    const mockRules = [
      {
        id: '1',
        title: 'Agent Architecture Fundamentals',
        slug: 'agent-architecture-fundamentals',
        content: 'Learn the basics of building agent architectures...',
        category: 'Foundation',
        seoKeywords: 'agent, architecture, design',
        viewCount: 250,
      },
      {
        id: '2',
        title: 'Tool Use and Function Calling',
        slug: 'tool-use-function-calling',
        content: 'Master tool use patterns for autonomous agents...',
        category: 'Advanced',
        seoKeywords: 'tools, functions, API',
        viewCount: 180,
      },
      {
        id: '3',
        title: 'Memory Systems for Agents',
        slug: 'memory-systems',
        content: 'Implement persistent memory for long-running agents...',
        category: 'Architecture',
        seoKeywords: 'memory, storage, persistence',
        viewCount: 220,
      },
    ];

    return NextResponse.json({
      data: mockRules,
      pagination: {
        page,
        limit,
        total: mockRules.length,
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch rules' },
      { status: 500 }
    );
  }
}
