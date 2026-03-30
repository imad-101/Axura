import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Templates",
  description:
    "Production-ready Next.js templates. Open source, free to use, ready to drop into your Next.js project. Dashboard, landing page, auth, and more.",
  openGraph: {
    title: "Templates | Axura",
    description: "Free, production-ready Next.js templates for every use case.",
  },
};

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
