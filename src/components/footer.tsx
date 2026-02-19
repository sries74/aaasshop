import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container max-w-screen-2xl">
        <div className="grid gap-8 md:grid-cols-4 mb-8">
          <div>
            <h3 className="font-bold mb-4">botb.cloud</h3>
            <p className="text-sm text-muted-foreground">
              Learn to build, deploy, and compete with AI agents.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/rules" className="text-muted-foreground hover:text-foreground">
                  Rules
                </Link>
              </li>
              <li>
                <Link href="/skills" className="text-muted-foreground hover:text-foreground">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="/workflows" className="text-muted-foreground hover:text-foreground">
                  Workflows
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-muted-foreground hover:text-foreground">
                  Agents
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Community</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/competition" className="text-muted-foreground hover:text-foreground">
                  Competition
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-sm text-muted-foreground text-center">
            © 2026 botb.cloud. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
