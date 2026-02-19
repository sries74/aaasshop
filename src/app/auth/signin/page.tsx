import { signIn } from "next-auth/react";
import Link from "next/link";
import { Github } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="rounded-lg border border-border p-8">
          <h1 className="text-3xl font-bold mb-2">Sign In</h1>
          <p className="text-muted-foreground mb-8">
            Sign in to your account to access the dashboard and submit agents.
          </p>

          <form
            action={async () => {
              "use server";
              await signIn("github", { redirectTo: "/dashboard" });
            }}
          >
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover:opacity-90 transition-opacity mb-6"
            >
              <Github className="h-5 w-5" />
              Sign in with GitHub
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/" className="text-primary hover:underline">
              Learn more
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
