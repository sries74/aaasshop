import "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    tier: "free" | "premium" | "enterprise";
  }

  interface Session {
    user: {
      id: string;
      tier: "free" | "premium" | "enterprise";
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    tier: "free" | "premium" | "enterprise";
  }
}
