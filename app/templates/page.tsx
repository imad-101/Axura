"use client";

import { useState, useMemo } from "react";
import { templates, categories } from "@/app/lib/templates";
import TemplateCard from "@/app/components/TemplateCard";
import Link from "next/link";

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState<"popular" | "newest">("popular");

  const filtered = useMemo(() => {
    let result = [...templates];

    if (activeCategory !== "All") result = result.filter((t) => t.category === activeCategory);

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tech.some((tech) => tech.toLowerCase().includes(q))
      );
    }

    result.sort((a, b) =>
      sortBy === "popular" ? b.downloads - a.downloads : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return result;
  }, [search, activeCategory, sortBy]);

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5 py-14 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-[32px] md:text-[40px] font-bold text-gray-900 tracking-[-0.03em] mb-2">
                Templates
              </h1>
              <p className="text-[15px] text-gray-600 max-w-md">
                Browse our collection of high-quality, production-ready Next.js templates.
              </p>
            </div>
            <div className="flex items-center gap-2 text-[12px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              {templates.length} Templates Available
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1120px] px-5 py-8">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          {/* Search */}
          <div className="relative w-full md:w-80">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates..."
              className="w-full text-[13px] pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl bg-white text-gray-950 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition"
            />
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Category */}
            <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-200 overflow-x-auto no-scrollbar">
              {["All", ...categories.filter(c => c !== "All").slice(0, 4)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-[12px] font-medium px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-white text-amber-700 shadow-sm border border-gray-200"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Toggle */}
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden shrink-0">
              {(["popular", "newest"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSortBy(s)}
                  className={`text-[12px] font-medium px-3.5 py-[7px] transition-colors ${
                    sortBy === s ? "bg-amber-600 text-white" : "bg-white text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {s === "popular" ? "Popular" : "Newest"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((t) => (
              <TemplateCard key={t.slug} template={t} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 border border-dashed border-gray-200 rounded-2xl">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-300"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </div>
            <p className="text-[15px] font-medium text-gray-900 mb-1">No templates found</p>
            <p className="text-[13px] text-gray-400">Try adjusting your search or filters</p>
            <button 
              onClick={() => {setSearch(""); setActiveCategory("All");}}
              className="mt-4 text-[13px] font-semibold text-amber-700 hover:text-amber-800"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
