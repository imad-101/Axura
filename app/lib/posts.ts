export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  featured: boolean;
  headings: { id: string; text: string; level: number }[];
}

export const blogCategories = [
  "All",
  "Next.js",
  "React",
  "Auth",
  "Payments",
  "AI",
  "Database",
  "Tooling",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export const posts: BlogPost[] = [
  {
    slug: "nextjs-15-server-components-deep-dive",
    title: "Server Components in Next.js 15: The Complete Mental Model",
    excerpt: "Understanding the rendering boundary between server and client components, when to use each, and how to avoid the most common pitfalls.",
    category: "Next.js",
    date: "2026-03-15",
    readTime: "12 min",
    author: "Alex Chen",
    featured: true,
    headings: [
      { id: "the-rendering-boundary", text: "The Rendering Boundary", level: 2 },
      { id: "server-components-by-default", text: "Server Components by Default", level: 2 },
      { id: "when-to-use-client", text: "When to Use Client Components", level: 2 },
      { id: "data-fetching-patterns", text: "Data Fetching Patterns", level: 2 },
      { id: "common-pitfalls", text: "Common Pitfalls", level: 2 },
      { id: "performance-implications", text: "Performance Implications", level: 2 },
    ],
    content: `The shift from client-rendered React to server-first rendering is a fundamentally different way of thinking about where your code runs and why.

## The Rendering Boundary

Every Next.js application has a rendering boundary. Components above this boundary run on the server. Components below it run on the client. The trick is understanding where that boundary sits and how to control it.

In Next.js 15, every component is a server component by default. This means your React code runs on the server, generates HTML, and sends it to the browser. No JavaScript bundle for these components reaches the client at all.

\`\`\`tsx
// This runs on the server — no JS shipped to the client
export default async function ProductPage() {
  const products = await db.product.findMany();

  return (
    <main>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </main>
  );
}
\`\`\`

The moment you add \`"use client"\` to a file, that component and everything it imports becomes part of the client bundle. This is the boundary.

## Server Components by Default

The default-server model means you should start every component as a server component and only add \`"use client"\` when you absolutely need browser APIs, event handlers, or React hooks like \`useState\` and \`useEffect\`.

This is a meaningful shift. In the old model, you would reach for \`useEffect\` to fetch data on mount. Now, you just \`await\` directly in your component function.

\`\`\`tsx
// Old pattern
"use client";
function ProductList() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("/api/products").then(r => r.json()).then(setProducts);
  }, []);
  return products.map(p => <div>{p.name}</div>);
}

// New pattern
async function ProductList() {
  const products = await db.product.findMany();
  return products.map(p => <div>{p.name}</div>);
}
\`\`\`

## When to Use Client Components

You need client components for interactive elements that respond to user events. Browser APIs like \`localStorage\`, \`window\`, or \`IntersectionObserver\`. React state and lifecycle hooks.

Everything else should stay on the server. This includes data fetching, heavy computations, and anything that touches environment variables or secrets.

## Data Fetching Patterns

The most ergonomic pattern in Next.js 15 is co-located data fetching. Each server component fetches exactly the data it needs, right where it needs it. Next.js automatically deduplicates fetch requests.

\`\`\`tsx
async function UserProfile({ userId }: { userId: string }) {
  const user = await db.user.findUnique({ where: { id: userId } });
  return <div>{user.name}</div>;
}
\`\`\`

## Common Pitfalls

The biggest mistake is wrapping everything in client components because you need one interactive element. Instead, push the client boundary as deep as possible.

\`\`\`tsx
// Bad: entire page is a client component
"use client";
export default function Page() { /* everything here ships to client */ }

// Good: only the interactive part is a client component
export default async function Page() {
  const data = await fetchData();
  return (
    <div>
      <StaticContent data={data} />
      <InteractiveWidget />
    </div>
  );
}
\`\`\`

## Performance Implications

Server components eliminate the JavaScript cost of rendering. A page with 50 server components and 2 client components only ships the JavaScript for those 2 client components. Time to Interactive drops, First Contentful Paint improves, and your bundle stays small.`,
  },
  {
    slug: "stripe-payments-nextjs",
    title: "Integrating Stripe Payments in Next.js from Scratch",
    excerpt: "Setting up Stripe Checkout, webhooks, subscription management, and handling edge cases in production.",
    category: "Payments",
    date: "2026-03-08",
    readTime: "18 min",
    author: "Priya Sharma",
    featured: false,
    headings: [
      { id: "project-setup", text: "Project Setup", level: 2 },
      { id: "checkout-sessions", text: "Checkout Sessions", level: 2 },
      { id: "webhook-handling", text: "Webhook Handling", level: 2 },
      { id: "subscription-management", text: "Subscription Management", level: 2 },
    ],
    content: `Stripe is the payment infrastructure of the modern web. Here is how to integrate it properly with Next.js.

## Project Setup

Install the Stripe SDK.

\`\`\`bash
npm install stripe @stripe/stripe-js
\`\`\`

Create a server-side Stripe instance. Never expose your secret key to the client.

\`\`\`tsx
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
});
\`\`\`

## Checkout Sessions

Create a session on your server and redirect the user to Stripe's hosted payment page.

\`\`\`tsx
export async function POST(req: Request) {
  const { priceId } = await req.json();

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: \`\${process.env.NEXT_PUBLIC_URL}/success\`,
    cancel_url: \`\${process.env.NEXT_PUBLIC_URL}/pricing\`,
  });

  return NextResponse.json({ url: session.url });
}
\`\`\`

## Webhook Handling

Webhooks are how Stripe tells your application about events. Payment succeeded, subscription canceled, invoice failed.

\`\`\`tsx
export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  const event = stripe.webhooks.constructEvent(
    body, signature, process.env.STRIPE_WEBHOOK_SECRET!
  );

  switch (event.type) {
    case "checkout.session.completed":
      break;
    case "customer.subscription.deleted":
      break;
  }

  return new Response("OK");
}
\`\`\`

## Subscription Management

For SaaS applications, use Stripe's Customer Portal for self-service subscription management. It handles upgrades, downgrades, cancellation, and payment method updates without you writing any UI.`,
  },
  {
    slug: "prisma-neon-database-setup",
    title: "Prisma + Neon: The Modern Database Stack for Next.js",
    excerpt: "Setting up Prisma ORM with Neon serverless Postgres for fast, type-safe database access.",
    category: "Database",
    date: "2026-02-28",
    readTime: "10 min",
    author: "Marcus Wei",
    featured: false,
    headings: [
      { id: "why-neon", text: "Why Neon", level: 2 },
      { id: "prisma-setup", text: "Prisma Setup", level: 2 },
      { id: "schema-design", text: "Schema Design", level: 2 },
      { id: "connection-pooling", text: "Connection Pooling", level: 2 },
    ],
    content: `Neon is a serverless Postgres provider that gives you branching, autoscaling, and a generous free tier. Paired with Prisma, it is the most productive database stack for Next.js.

## Why Neon

Traditional Postgres databases require you to manage connections, scale vertically, and pay for idle compute. Neon eliminates all of that. Your database scales to zero when nobody is using it.

## Prisma Setup

Install Prisma and initialize it.

\`\`\`bash
npm install prisma @prisma/client
npx prisma init
\`\`\`

## Schema Design

\`\`\`prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  posts     Post[]
  createdAt DateTime @default(now())
}

model Post {
  title     String
  content   String
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
}
\`\`\`

## Connection Pooling

For serverless environments like Vercel, use Neon's built-in connection pooling to avoid exhausting database connections.`,
  },
  {
    slug: "nextauth-authentication",
    title: "Authentication Patterns in Next.js with NextAuth.js",
    excerpt: "From social logins to magic links to credential-based auth in modern Next.js applications.",
    category: "Auth",
    date: "2026-02-20",
    readTime: "15 min",
    author: "Sarah Dev",
    featured: false,
    headings: [
      { id: "auth-strategies", text: "Auth Strategies Overview", level: 2 },
      { id: "social-login", text: "Social Login Setup", level: 2 },
      { id: "session-management", text: "Session Management", level: 2 },
      { id: "protecting-routes", text: "Protecting Routes", level: 2 },
    ],
    content: `Authentication is the foundation of any application with user accounts. NextAuth.js provides a flexible, secure way to add auth to Next.js.

## Auth Strategies Overview

OAuth providers like Google and GitHub handle identity verification for you. Magic links send a one-time login URL. Credential-based auth uses traditional username and password combinations.

## Social Login Setup

\`\`\`tsx
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google, GitHub],
});
\`\`\`

## Session Management

NextAuth.js supports both JWT and database sessions. JWT sessions are stateless and fast but cannot be revoked individually.

## Protecting Routes

Use middleware to protect routes at the edge. This prevents unauthorized users from even reaching your server components.`,
  },
  {
    slug: "react-server-actions",
    title: "React Server Actions: Forms Without API Routes",
    excerpt: "How Server Actions eliminate API route boilerplate for form submissions and data mutations.",
    category: "React",
    date: "2026-02-10",
    readTime: "9 min",
    author: "Jake Morris",
    featured: false,
    headings: [
      { id: "what-are-server-actions", text: "What Are Server Actions", level: 2 },
      { id: "form-handling", text: "Form Handling", level: 2 },
      { id: "validation", text: "Input Validation", level: 2 },
      { id: "revalidation", text: "Data Revalidation", level: 2 },
    ],
    content: `Server Actions are functions that run on the server but can be called directly from your components.

## What Are Server Actions

A Server Action is a function marked with \`"use server"\`. It runs exclusively on the server, has access to your database and environment variables.

\`\`\`tsx
"use server";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  await db.post.create({ data: { title } });
  revalidatePath("/posts");
}
\`\`\`

## Form Handling

Pass the server action directly to the form's \`action\` attribute. No API route needed.

## Input Validation

Always validate input on the server. Use Zod to parse and validate form data before processing.

## Data Revalidation

After a mutation, call \`revalidatePath\` or \`revalidateTag\` to trigger Next.js to re-fetch the affected data and update the UI.`,
  },
  {
    slug: "building-ai-features-claude",
    title: "Building AI Features with Claude API in Next.js",
    excerpt: "Integrating Anthropic Claude for chat interfaces, content generation, and structured data extraction.",
    category: "AI",
    date: "2026-01-30",
    readTime: "14 min",
    author: "Natalie Kim",
    featured: false,
    headings: [
      { id: "api-setup", text: "API Setup", level: 2 },
      { id: "streaming-responses", text: "Streaming Responses", level: 2 },
      { id: "structured-output", text: "Structured Output", level: 2 },
      { id: "cost-management", text: "Cost Management", level: 2 },
    ],
    content: `AI features are no longer optional for modern applications. The Claude API makes it straightforward to add intelligence to your Next.js app.

## API Setup

\`\`\`tsx
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});
\`\`\`

## Streaming Responses

For chat interfaces, streaming is essential. Users should see the response appear word by word.

\`\`\`tsx
export async function POST(req: Request) {
  const { messages } = await req.json();

  const stream = anthropic.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages,
  });

  return new Response(stream.toReadableStream());
}
\`\`\`

## Structured Output

Use system prompts and JSON mode to get structured, parseable responses for data extraction tasks.

## Cost Management

Monitor API usage closely. Claude pricing is per-token, so cache common responses and use the smallest model that meets your quality bar.`,
  },
  {
    slug: "tailwind-v4-migration",
    title: "Migrating to Tailwind CSS v4: What Actually Changed",
    excerpt: "New configuration format, theme system, and breaking changes you need to handle.",
    category: "Tooling",
    date: "2026-01-15",
    readTime: "8 min",
    author: "Liam Park",
    featured: false,
    headings: [
      { id: "whats-new", text: "What is New in v4", level: 2 },
      { id: "configuration-changes", text: "Configuration Changes", level: 2 },
      { id: "theme-system", text: "The New Theme System", level: 2 },
      { id: "migration-steps", text: "Step-by-Step Migration", level: 2 },
    ],
    content: `Tailwind CSS v4 is a ground-up rewrite with a new engine and CSS-first configuration.

## What is New in v4

The biggest change is CSS-first configuration. Instead of a JavaScript config file, you define your theme using CSS custom properties.

\`\`\`css
@import "tailwindcss";

@theme inline {
  --color-primary: #F59E0B;
  --font-sans: "Inter", sans-serif;
}
\`\`\`

## Configuration Changes

The \`tailwind.config.js\` file is no longer needed for most projects. Theme values and plugins are configured in CSS.

## The New Theme System

Theme values are CSS custom properties that you can reference anywhere, not just in Tailwind utility classes.

## Step-by-Step Migration

Run the official migration tool, review the changes, fix broken utility classes, and update your configuration format.`,
  },
  {
    slug: "resend-email-nextjs",
    title: "Transactional Emails with Resend and React Email",
    excerpt: "Building beautiful, reliable transactional emails using React components.",
    category: "Tooling",
    date: "2026-01-05",
    readTime: "7 min",
    author: "Emily Jones",
    featured: false,
    headings: [
      { id: "why-resend", text: "Why Resend", level: 2 },
      { id: "react-email-templates", text: "React Email Templates", level: 2 },
      { id: "sending-emails", text: "Sending Emails", level: 2 },
    ],
    content: `Email is still the backbone of user communication. Resend makes it easy.

## Why Resend

Resend is built specifically for developers. Clean API, excellent deliverability, and you design emails using React components.

## React Email Templates

\`\`\`tsx
import { Html, Body, Container, Text, Button } from "@react-email/components";

export function WelcomeEmail({ name }: { name: string }) {
  return (
    <Html>
      <Body>
        <Container>
          <Text>Welcome, {name}!</Text>
          <Button href="https://axura.dev/dashboard">
            Get Started
          </Button>
        </Container>
      </Body>
    </Html>
  );
}
\`\`\`

## Sending Emails

Integrate Resend in your server actions or API routes. The API is minimal. Provide the recipient, subject, and your React component.`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (category === "All") return posts;
  return posts.filter((p) => p.category === category);
}

export function getFeaturedPost(): BlogPost | undefined {
  return posts.find((p) => p.featured);
}

export function getLatestPosts(count: number = 4): BlogPost[] {
  return [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}

export function getRelatedPosts(currentSlug: string, count: number = 2): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return [];
  return posts
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, count);
}
