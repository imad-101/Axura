import Link from "next/link";
import type { BlogPost } from "@/app/lib/posts";

export default function BlogCard({ post, variant = "default" }: { post: BlogPost; variant?: "default" | "compact" | "featured" }) {
  if (variant === "featured") {
    return (
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <div className="h-full border border-gray-200 rounded-xl bg-white p-6 md:p-8 hover:border-gray-300 hover:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-hover bg-accent-bg border border-amber-200/60 px-2 py-0.5 rounded-md">
                Featured
              </span>
              <span className="text-[10px] font-medium text-gray-500 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-md">
                {post.category}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-950 tracking-[-0.02em] leading-snug mb-3 group-hover:text-accent-hover transition-colors">
              {post.title}
            </h3>
            <p className="text-[14px] text-gray-500 leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-gray-400 mt-6 pt-4 border-t border-gray-100">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </time>
            <span>&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/blog/${post.slug}`} className="group block py-3 border-b border-gray-100 last:border-0">
        <h3 className="text-[14px] font-medium text-gray-950 leading-snug mb-0.5 group-hover:text-accent-hover transition-colors">
          {post.title}
        </h3>
        <div className="flex items-center gap-2 text-[11px] text-gray-400">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </time>
          <span>&middot;</span>
          <span>{post.readTime}</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <div className="h-full border border-gray-200 rounded-xl bg-white p-5 hover:border-gray-300 hover:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.06)] transition-all duration-300">
        <span className="inline-block text-[10px] font-medium text-gray-500 bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded-md mb-3">
          {post.category}
        </span>
        <h3 className="text-[15px] font-semibold text-gray-950 tracking-[-0.01em] leading-snug mb-2 line-clamp-2 group-hover:text-accent-hover transition-colors">
          {post.title}
        </h3>
        <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2 mb-3">{post.excerpt}</p>
        <div className="flex items-center gap-2 text-[11px] text-gray-400">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </time>
          <span>&middot;</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </Link>
  );
}
