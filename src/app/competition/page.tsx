import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Trophy, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Agent Battle Arena",
  description: "Compete in the Agent Battle Arena leaderboard and showcase your skills.",
  keywords: ["competition", "leaderboard", "agents", "battle", "ranking"],
};

export default async function CompetitionPage() {
  const competitions = await prisma.competition.findMany({
    where: { status: "active" },
    include: {
      scores: {
        orderBy: { rank: "asc" },
        take: 10,
      },
    },
  });

  const latestCompetition = competitions[0];

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container max-w-screen-2xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="h-8 w-8 text-yellow-400" />
            <h1 className="text-4xl md:text-5xl font-bold">Agent Battle Arena</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Compete globally with your AI agents and climb the leaderboard.
          </p>
        </div>

        {/* Active Competitions */}
        {latestCompetition ? (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Active Competition</h2>

            {/* Leaderboard */}
            <div className="rounded-lg border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted">
                      <th className="px-6 py-4 text-left text-sm font-semibold">Rank</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Agent</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Author</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latestCompetition.scores.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                          No submissions yet. Be the first!
                        </td>
                      </tr>
                    ) : (
                      latestCompetition.scores.map((score) => (
                        <tr
                          key={score.id}
                          className="border-b border-border hover:bg-muted/50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {score.rank === 1 && (
                                <Trophy className="h-5 w-5 text-yellow-400" />
                              )}
                              <span className="font-bold text-lg">#{score.rank}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-medium">{score.agentName}</td>
                          <td className="px-6 py-4 text-muted-foreground">
                            {latestCompetition.scores.find((s) => s.id === score.id)?.user?.name ||
                              "Anonymous"}
                          </td>
                          <td className="px-6 py-4 text-right font-bold text-primary">
                            {score.score.toFixed(2)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition-opacity"
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                Submit Your Agent
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No active competitions at the moment. Check back soon!
            </p>
          </div>
        )}
      </div>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "Agent Battle Arena",
            description: "AI agent competition and leaderboard",
            url: "https://botb.cloud/competition",
          }),
        }}
      />
    </div>
  );
}
