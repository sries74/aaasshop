export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pageParam = searchParams.get('page') || '1';
    const limitParam = searchParams.get('limit') || '10';

    // Input validation
    const page = Math.max(1, Math.min(parseInt(pageParam) || 1, 1000));
    const limit = Math.max(1, Math.min(parseInt(limitParam) || 10, 100));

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

    return Response.json({
      data: mockRules,
      pagination: {
        page,
        limit,
        total: mockRules.length,
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return Response.json(
      { error: 'Failed to fetch rules' },
      { status: 500 }
    );
  }
}
