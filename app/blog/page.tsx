"use client";

import { useState, useMemo } from "react";
import { posts, blogCategories } from "@/app/lib/posts";
import Link from "next/link";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featured = posts.find(p => p.featured) || posts[0];

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5 py-14 md:py-20 text-center">
            <h1 className="text-[40px] md:text-[52px] font-bold text-gray-900 tracking-[-0.04em] leading-[1.1] mb-4">
              The Engineering <span className="text-amber-600">Blog</span>
            </h1>
            <p className="text-[16px] text-gray-600 max-w-xl mx-auto leading-relaxed">
              Technical articles, tutorials, and insights from the team behind Axura. Learn how to build better software.
            </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1120px] px-5 py-12">
        {/* Cat filters */}
        <div className="flex items-center justify-center gap-1.5 flex-wrap mb-14">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[12px] font-semibold px-4 py-2 rounded-full border transition-all ${
                activeCategory === cat
                  ? "bg-amber-600 text-white border-amber-600 shadow-sm shadow-amber-600/10"
                  : "bg-white text-gray-600 border-gray-200 hover:border-amber-300 hover:text-amber-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Card */}
        {activeCategory === "All" && featured && (
           <div className="mb-20">
             <Link href={`/blog/${featured.slug}`} className="group flex flex-col md:flex-row gap-8 lg:gap-16 items-center">
                <div className="w-full md:w-[60%] aspect-[16/9] bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden relative">
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="font-mono text-[100px] font-bold text-gray-100/50 select-none">01</div>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-gray-50/80 to-transparent" />
                </div>
                <div className="w-full md:w-[40%] space-y-5">
                   <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md uppercase tracking-widest">
                      Featured Post
                   </span>
                   <h2 className="text-[28px] lg:text-[36px] font-bold text-gray-900 tracking-[-0.03em] leading-tight group-hover:text-amber-700 transition-colors">
                     {featured.title}
                   </h2>
                   <p className="text-[15px] text-gray-600 leading-relaxed line-clamp-3">
                     {featured.excerpt}
                   </p>
                   <div className="flex items-center gap-4 text-[12px] text-gray-500 font-medium">
                     <span>{featured.author}</span>
                     <span>&middot;</span>
                     <span>{featured.readTime}</span>
                   </div>
                </div>
             </Link>
           </div>
        )}

        {/* Grid List */}
        <div className="space-y-4">
          <h3 className="text-[18px] font-bold text-gray-900 mb-6 flex items-center gap-2">
             Recent Articles
             <span className="w-2 h-2 rounded-full bg-amber-500" />
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.filter(p => activeCategory !== "All" || p.slug !== (featured?.slug)).map((post, idx) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col h-full bg-white border border-gray-100 rounded-2xl p-6 hover:border-amber-200 hover:shadow-[0_8px_24px_rgba(180,83,9,0.06)] transition-all">
                <div className="font-mono text-[42px] font-bold text-gray-50 mb-4 select-none leading-none">
                  {idx < 9 ? `0${idx + 2}` : idx + 2}
                </div>
                <div className="flex-1">
                   <span className="text-[10px] font-bold text-amber-700 mb-3 block uppercase">
                      {post.category}
                   </span>
                   <h4 className="text-[17px] font-bold text-gray-900 leading-snug mb-3 group-hover:text-amber-700 transition-colors">
                     {post.title}
                   </h4>
                   <p className="text-[13px] text-gray-600 leading-relaxed line-clamp-2">
                     {post.excerpt}
                   </p>
                </div>
                <div className="mt-6 pt-5 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-500 font-medium">
                    <time>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>
                    <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
