import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://botb.cloud"),
  title: {
    default: "Agent Education Hub | botb.cloud",
    template: "%s | botb.cloud",
  },
  description:
    "Learn to build, deploy, and compete with AI agents. Master OpenClaw skills, workflows, and best practices.",
  keywords: [
    "AI agents",
    "OpenClaw",
    "agent development",
    "automation",
    "education",
    "tutorials",
  ],
  authors: [{ name: "botb.cloud Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://botb.cloud",
    title: "Agent Education Hub | botb.cloud",
    description:
      "Learn to build, deploy, and compete with AI agents. Master OpenClaw skills, workflows, and best practices.",
    images: [
      {
        url: "https://botb.cloud/og-image.png",
        width: 1200,
        height: 630,
        alt: "botb.cloud - Agent Education Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agent Education Hub | botb.cloud",
    description:
      "Learn to build, deploy, and compete with AI agents. Master OpenClaw skills, workflows, and best practices.",
    images: ["https://botb.cloud/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://botb.cloud",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
      </head>
      <body className={inter.className}>
        <Providers>
          <Navbar />
          <main className="min-h-screen bg-background">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
