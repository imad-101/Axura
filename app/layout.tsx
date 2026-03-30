import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Axura — Next.js Templates & Developer Blog",
    template: "%s | Axura",
  },
  description:
    "Free, open-source Next.js templates and in-depth technical tutorials. Ship faster with production-ready boilerplates.",
  keywords: ["Next.js", "React", "templates", "boilerplate", "TypeScript", "Tailwind CSS", "open source"],
  openGraph: {
    title: "Axura — Next.js Templates & Developer Blog",
    description: "Free, open-source Next.js templates and in-depth technical tutorials.",
    type: "website",
    locale: "en_US",
    siteName: "Axura",
  },
  twitter: {
    card: "summary_large_image",
    title: "Axura — Next.js Templates & Developer Blog",
    description: "Free, open-source Next.js templates and in-depth technical tutorials.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
