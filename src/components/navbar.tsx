"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { ModeToggle } from "./mode-toggle";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-8 flex items-center space-x-2">
          <span className="font-bold">botb.cloud</span>
        </Link>

        <div className="flex flex-1 items-center justify-between md:justify-end">
          <div className="hidden gap-6 md:flex">
            <Link
              href="/rules"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Rules
            </Link>
            <Link
              href="/skills"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Skills
            </Link>
            <Link
              href="/workflows"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Workflows
            </Link>
            <Link
              href="/agents"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Agents
            </Link>
            <Link
              href="/competition"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Competition
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <ModeToggle />
            {session?.user ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut()}
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => signIn("github")}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
