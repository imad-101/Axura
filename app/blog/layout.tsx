import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Deep dives into Next.js, React, and the modern web stack. Tutorials on authentication, payments, AI integration, database setup, and developer tooling.",
  openGraph: {
    title: "Blog | Axura",
    description:
      "Technical blog posts and tutorials for Next.js developers.",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
