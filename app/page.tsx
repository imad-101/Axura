import Link from "next/link";
import { templates, categories } from "./lib/templates";
import { getLatestPosts, getFeaturedPost } from "./lib/posts";

export default function HomePage() {
  const latestPosts = getLatestPosts(4);
  const featuredPost = getFeaturedPost();
  const recentPosts = latestPosts.filter(p => !p.featured).slice(0, 3);
  const heroTemplates = templates.slice(0, 6);
  const featured = templates.find(t => t.featured) ?? templates[0];

  return (
    <div className="w-full">

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HERO
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5">
          {/* Info strip */}
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
              <span className="font-mono text-[11px] text-gray-400 tracking-wide">
                {templates.length} free templates · open source · MIT
              </span>
            </div>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="font-mono text-[11px] text-gray-500 hover:text-gray-900 flex items-center gap-1.5 transition-colors">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              github.com/axura
            </a>
          </div>

          {/* Split hero */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px]">
            {/* Left */}
            <div className="flex flex-col justify-center py-16 lg:py-20 pr-0 lg:pr-16 lg:border-r border-gray-100">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full mb-6 self-start">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                Production-ready boilerplates
              </div>

              <h1 className="text-[40px] md:text-[54px] font-bold text-gray-900 tracking-[-0.04em] leading-[1.04] mb-5">
                Next.js templates
                <br />
                <span className="text-gray-400">for developers</span>
                <br />
                <span className="text-gray-400">who ship.</span>
              </h1>

              <p className="text-[14px] text-gray-600 leading-relaxed max-w-[320px] mb-8">
                Clone any template from GitHub. Built with the exact stack you need — auth, payments, AI, and more.
              </p>

              <div className="flex items-center gap-2.5">
                <Link href="/templates"
                  className="text-[13px] font-semibold bg-amber-600 text-white px-5 py-2.5 rounded-lg hover:bg-amber-700 transition-colors">
                  Browse templates
                </Link>
                <Link href="/blog"
                  className="text-[13px] font-medium text-gray-600 border border-gray-200 px-5 py-2.5 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-all">
                  Read the blog
                </Link>
              </div>

              <div className="flex items-center gap-8 mt-10 pt-10 border-t border-gray-100">
                {[
                  { n: templates.length, label: "templates" },
                  { n: "100%", label: "free" },
                  { n: "MIT", label: "license" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-[22px] font-bold text-gray-900 tracking-tight font-mono">{s.n}</div>
                    <div className="text-[11px] text-gray-500 uppercase tracking-wider font-mono">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — mini template grid */}
            <div className="hidden lg:flex flex-col justify-center py-10 pl-10">
              <div className="grid grid-cols-2 gap-2">
                {heroTemplates.map((t) => (
                  <Link key={t.slug} href={`/templates/${t.slug}`}
                    className="group border border-gray-100 rounded-xl p-4 hover:border-amber-200 hover:bg-amber-50/40 transition-all duration-200">
                    <div className="flex items-center gap-2 mb-2.5">
                      <div className="w-6 h-6 rounded-md bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                        <span className="font-mono text-[9px] font-bold text-amber-700">
                          {t.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-500">{t.category}</span>
                    </div>
                    <p className="text-[12px] font-semibold text-gray-800 leading-tight group-hover:text-amber-700 transition-colors">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-gray-600 mt-1 line-clamp-1">{t.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          TEMPLATES — Intuitive showcase
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5 pt-20 pb-24">

          {/* Section header */}
          <div className="flex items-baseline justify-between mb-6">
            <div>
              <h2 className="text-[22px] font-bold text-gray-900 tracking-[-0.025em]">
                All templates
              </h2>
              <p className="text-[13px] text-gray-600 mt-0.5">
                Clone from GitHub and deploy in minutes.
              </p>
            </div>
            <Link href="/templates"
              className="text-[13px] font-medium text-amber-700 hover:text-amber-800 transition-colors">
              View all &rarr;
            </Link>
          </div>

          {/* Category tab strip */}
          <div className="flex items-center gap-1.5 flex-wrap mb-8">
            {categories.slice(0, 8).map((cat) => (
              <Link key={cat}
                href={cat === "All" ? "/templates" : `/templates?category=${encodeURIComponent(cat)}`}
                className="text-[11px] font-medium text-gray-700 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50 transition-all">
                {cat}
              </Link>
            ))}
          </div>

          {/* Featured + grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4">

            {/* Featured template — tall left card */}
            <Link href={`/templates/${featured.slug}`} className="group block">
              <div className="h-full border border-gray-100 rounded-2xl p-6 hover:border-amber-200 hover:shadow-[0_8px_32px_rgba(180,83,9,0.07)] transition-all duration-300 flex flex-col">
                <div className="flex items-center justify-between mb-auto">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center">
                    <span className="font-mono text-[13px] font-bold text-amber-700">
                      {featured.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                    Featured
                  </span>
                </div>

                <div className="mt-24 mb-4">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                    {featured.category}
                  </span>
                  <h3 className="text-[20px] font-bold text-gray-900 tracking-[-0.02em] mt-1 mb-2 group-hover:text-amber-700 transition-colors">
                    {featured.name}
                  </h3>
                  <p className="text-[13px] text-gray-600 leading-relaxed">
                    {featured.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {featured.tech.map(t => (
                    <span key={t} className="text-[10px] text-gray-600 bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-[11px] text-gray-500">{featured.downloads.toLocaleString()} clones</span>
                  <span className="text-[11px] font-semibold text-amber-700 flex items-center gap-1">
                    Clone &rarr;
                  </span>
                </div>
              </div>
            </Link>

            {/* 2×3 grid of other templates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
              {templates.filter(t => t.slug !== featured.slug).slice(0, 6).map((t) => (
                <Link key={t.slug} href={`/templates/${t.slug}`} className="group block">
                  <div className="border border-gray-100 rounded-xl p-4 hover:border-amber-200 hover:shadow-[0_4px_16px_rgba(180,83,9,0.06)] transition-all duration-200">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                        <span className="font-mono text-[9px] font-bold text-amber-700">
                          {t.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-[13px] font-semibold text-gray-900 tracking-[-0.01em] group-hover:text-amber-700 transition-colors truncate">
                            {t.name}
                          </h3>
                          <span className="text-[9px] font-mono text-gray-500 shrink-0">{t.category}</span>
                        </div>
                        <p className="text-[11px] text-gray-600 line-clamp-1 mt-0.5">{t.description}</p>
                        <div className="flex items-center gap-1.5 mt-2">
                          {t.tech.slice(0, 2).map(tech => (
                            <span key={tech} className="text-[9px] text-gray-500 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          BLOG — Editorial, numbered
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-gray-50/40 border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5 py-20 md:py-24">
          <div className="flex items-baseline justify-between mb-10">
            <div>
              <h2 className="text-[22px] font-bold text-gray-900 tracking-[-0.025em]">
                From the blog
              </h2>
              <p className="text-[13px] text-gray-600 mt-0.5">Engineering deep-dives on Next.js and the modern stack.</p>
            </div>
            <Link href="/blog" className="text-[13px] font-medium text-amber-700 hover:text-amber-800 transition-colors">
              All posts &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">

            {/* Featured post — big left card */}
            {featuredPost && (
              <Link href={`/blog/${featuredPost.slug}`} className="group block">
                <div className="h-full bg-white border border-gray-100 rounded-2xl p-7 hover:border-amber-200 hover:shadow-[0_8px_32px_rgba(180,83,9,0.07)] transition-all duration-300">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">{featuredPost.category}</span>
                  </div>
                  <div className="font-mono text-[56px] font-bold text-gray-100 leading-none mb-4 select-none">
                    01
                  </div>
                  <h3 className="text-[20px] font-bold text-gray-900 tracking-[-0.02em] leading-snug mb-3 group-hover:text-amber-700 transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-[13px] text-gray-600 leading-relaxed line-clamp-2 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-[11px] text-gray-500 font-medium">
                      <span>{featuredPost.author}</span>
                      <span>&middot;</span>
                      <time dateTime={featuredPost.date}>
                        {new Date(featuredPost.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </time>
                    </div>
                    <span className="text-[11px] font-medium text-gray-500">{featuredPost.readTime}</span>
                  </div>
                </div>
              </Link>
            )}

            {/* Recent posts — numbered stack */}
            <div className="flex flex-col gap-3">
              {recentPosts.map((post, i) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                  <div className="bg-white border border-gray-100 rounded-xl p-5 hover:border-amber-200 hover:shadow-[0_4px_16px_rgba(180,83,9,0.06)] transition-all duration-200">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-[22px] font-bold text-gray-100 leading-none shrink-0 select-none mt-0.5">
                        0{i + 2}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-amber-600 uppercase tracking-wide">
                          {post.category}
                        </span>
                        <h3 className="text-[13px] font-semibold text-gray-900 leading-snug mt-0.5 group-hover:text-amber-700 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <span className="text-[11px] text-gray-500 mt-1.5 block">{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CTA
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5 py-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-[20px] font-bold text-gray-900 tracking-[-0.02em] mb-1">Start building today</h2>
            <p className="text-[13px] text-gray-600">Every template is free. Clone, customize, ship.</p>
          </div>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-[13px] font-semibold bg-amber-600 text-white px-5 py-2.5 rounded-lg hover:bg-amber-700 shrink-0 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            View on GitHub
          </a>
        </div>
      </section>

    </div>
  );
}
