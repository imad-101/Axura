export interface Template {
  slug: string;
  name: string;
  category: string;
  description: string;
  tech: string[];
  downloads: number;
  githubUrl: string;
  previewUrl: string;
  author: string;
  featured: boolean;
  price: "free" | "pro";
  createdAt: string;
}

export const categories = [
  "All",
  "Dashboard",
  "Landing Page",
  "SaaS",
  "E-Commerce",
  "Blog",
  "Portfolio",
  "AI",
  "Auth",
  "Components",
] as const;

export type Category = (typeof categories)[number];

export const templates: Template[] = [
  {
    slug: "dashboard-starter",
    name: "Dashboard Starter",
    category: "Dashboard",
    description: "Admin dashboard with sidebar navigation, analytics charts, data tables, and settings panel. Built with server components.",
    tech: ["Next.js 15", "Tailwind CSS", "shadcn/ui", "Recharts"],
    downloads: 2840,
    githubUrl: "https://github.com/axura/dashboard-starter",
    previewUrl: "https://dashboard-starter.axura.dev",
    author: "axura",
    featured: true,
    price: "free",
    createdAt: "2025-12-15",
  },
  {
    slug: "saas-landing",
    name: "SaaS Landing Page",
    category: "SaaS",
    description: "High-converting landing page with hero, features grid, pricing cards, testimonials, and CTA sections. Fully responsive.",
    tech: ["Next.js 15", "Tailwind CSS", "shadcn/ui"],
    downloads: 3120,
    githubUrl: "https://github.com/axura/saas-landing",
    previewUrl: "https://saas-landing.axura.dev",
    author: "axura",
    featured: true,
    price: "free",
    createdAt: "2025-11-20",
  },
  {
    slug: "ai-chat-interface",
    name: "AI Chat Interface",
    category: "AI",
    description: "ChatGPT-style interface with streaming responses, markdown rendering, code highlighting, and conversation history.",
    tech: ["Next.js 15", "AI SDK", "Tailwind CSS", "shadcn/ui"],
    downloads: 3870,
    githubUrl: "https://github.com/axura/ai-chat",
    previewUrl: "https://ai-chat.axura.dev",
    author: "axura",
    featured: true,
    price: "free",
    createdAt: "2026-02-28",
  },
  {
    slug: "auth-flow",
    name: "Auth Flow Kit",
    category: "Auth",
    description: "Complete authentication flow with login, register, email verification, password reset, and 2FA pages.",
    tech: ["Next.js 15", "NextAuth.js", "Tailwind CSS", "Zod"],
    downloads: 1940,
    githubUrl: "https://github.com/axura/auth-flow",
    previewUrl: "https://auth-flow.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2026-01-08",
  },
  {
    slug: "ecommerce-storefront",
    name: "E-Commerce Storefront",
    category: "E-Commerce",
    description: "Product catalog with cart management, multi-step checkout, order tracking, and Stripe integration.",
    tech: ["Next.js 15", "Stripe", "Tailwind CSS", "Prisma"],
    downloads: 1680,
    githubUrl: "https://github.com/axura/ecommerce",
    previewUrl: "https://ecommerce.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2026-02-14",
  },
  {
    slug: "blog-engine",
    name: "Blog Engine",
    category: "Blog",
    description: "MDX-powered blog with categories, search, RSS feed, SEO metadata, syntax highlighting, and admin editor.",
    tech: ["Next.js 15", "MDX", "Tailwind CSS", "Contentlayer"],
    downloads: 2210,
    githubUrl: "https://github.com/axura/blog-engine",
    previewUrl: "https://blog.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2025-10-30",
  },
  {
    slug: "portfolio-minimal",
    name: "Portfolio Minimal",
    category: "Portfolio",
    description: "Clean developer portfolio with project showcase, filterable grid, about section, and contact form.",
    tech: ["Next.js 15", "Tailwind CSS", "shadcn/ui"],
    downloads: 4150,
    githubUrl: "https://github.com/axura/portfolio",
    previewUrl: "https://portfolio.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2025-09-22",
  },
  {
    slug: "component-library",
    name: "Component Library",
    category: "Components",
    description: "50+ UI components with multiple variants, sizes, states, and Storybook documentation. Drop-in ready.",
    tech: ["Next.js 15", "Tailwind CSS", "shadcn/ui", "Storybook"],
    downloads: 5230,
    githubUrl: "https://github.com/axura/components",
    previewUrl: "https://components.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2025-08-15",
  },
  {
    slug: "analytics-dashboard",
    name: "Analytics Dashboard",
    category: "Dashboard",
    description: "Real-time analytics with interactive charts, geographic heatmaps, funnel visualization, and CSV export.",
    tech: ["Next.js 15", "Recharts", "Tailwind CSS", "shadcn/ui"],
    downloads: 1890,
    githubUrl: "https://github.com/axura/analytics",
    previewUrl: "https://analytics.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2026-03-01",
  },
  {
    slug: "waitlist-page",
    name: "Waitlist Page",
    category: "Landing Page",
    description: "Pre-launch waitlist with email capture, live signup counter, social proof, features preview, and FAQ.",
    tech: ["Next.js 15", "Tailwind CSS", "Resend"],
    downloads: 2670,
    githubUrl: "https://github.com/axura/waitlist",
    previewUrl: "https://waitlist.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2026-01-05",
  },
  {
    slug: "marketing-agency",
    name: "Marketing Agency",
    category: "Landing Page",
    description: "Multi-page agency site with services, case studies, team profiles, testimonial carousel, and contact page.",
    tech: ["Next.js 15", "Tailwind CSS", "shadcn/ui"],
    downloads: 1320,
    githubUrl: "https://github.com/axura/agency",
    previewUrl: "https://agency.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2026-01-25",
  },
  {
    slug: "settings-panel",
    name: "Settings Panel",
    category: "Components",
    description: "Multi-tab settings with profile editing, notifications, security, billing, and API key management.",
    tech: ["Next.js 15", "React Hook Form", "Tailwind CSS", "Zod"],
    downloads: 1560,
    githubUrl: "https://github.com/axura/settings",
    previewUrl: "https://settings.axura.dev",
    author: "axura",
    featured: false,
    price: "free",
    createdAt: "2026-03-10",
  },
];

export function getTemplateBySlug(slug: string): Template | undefined {
  return templates.find((t) => t.slug === slug);
}

export function getTemplatesByCategory(category: string): Template[] {
  if (category === "All") return templates;
  return templates.filter((t) => t.category === category);
}

export function getFeaturedTemplates(): Template[] {
  return templates.filter((t) => t.featured);
}
