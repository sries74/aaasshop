import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  return (
    <div className="min-h-screen bg-background py-12 md:py-20">
      <div className="container max-w-screen-2xl">
        <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

        <div className="grid gap-8 md:grid-cols-3">
          {/* User Profile */}
          <div className="rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">Profile</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium">{session.user.name || "Not set"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{session.user.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tier</p>
                <p className="font-medium capitalize">Free</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/competition"
                className="block px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
              >
                Submit Agent
              </Link>
              <Link
                href="/skills"
                className="block px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
              >
                Explore Skills
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4">Stats</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Agents Submitted</p>
                <p className="text-2xl font-bold">0</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Best Rank</p>
                <p className="text-2xl font-bold">-</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
