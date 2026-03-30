import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { posts, getPostBySlug, getRelatedPosts } from "@/app/lib/posts";
import TableOfContents from "./TableOfContents";

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date, authors: [post.author] },
  };
}

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) { codeLines.push(lines[i]); i++; }
      i++;
      elements.push(
        <div key={key++} className="my-10 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          {lang && <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 text-[11px] font-bold uppercase tracking-widest text-amber-700">{lang}</div>}
          <pre className="bg-[#0a0a0a] p-6 lg:p-8 overflow-x-auto">
            <code className="font-mono text-[14px] leading-[1.8] text-gray-300 block">{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    if (line.startsWith("## ")) {
      const text = line.slice(3);
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      elements.push(<h2 key={key++} id={id} className="text-[26px] md:text-[30px] font-bold text-gray-900 tracking-[-0.03em] mt-16 mb-6 scroll-mt-24">{text}</h2>);
      i++; continue;
    }

    if (line.startsWith("### ")) {
      const text = line.slice(4);
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      elements.push(<h3 key={key++} id={id} className="text-[20px] font-bold text-gray-900 tracking-[-0.02em] mt-10 mb-4 scroll-mt-24">{text}</h3>);
      i++; continue;
    }

    if (line.trim() === "") { i++; continue; }

    const processInlineCode = (text: string) => {
      return text.split(/(`[^`]+`)/g).map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return <code key={idx} className="font-mono text-[0.9em] bg-amber-50 text-amber-800 border border-amber-100 px-1.5 py-0.5 rounded font-medium">{part.slice(1, -1)}</code>;
        }
        return part;
      });
    };

    elements.push(<p key={key++} className="text-[17px] leading-[1.9] text-gray-600 mb-6">{processInlineCode(line)}</p>);
    i++;
  }
  return elements;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const relatedPosts = getRelatedPosts(slug, 2);

  return (
    <div className="w-full bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5 py-4">
          <nav className="flex items-center gap-2 text-[12px] text-gray-500">
            <Link href="/blog" className="hover:text-gray-900 transition-colors">Blog</Link>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            <span className="text-gray-900 font-medium truncate max-w-xs">{post.title}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-[1120px] px-5 py-12 md:py-20">
        <div className="flex flex-col xl:flex-row gap-16">
          <article className="flex-1 max-w-[760px] mx-auto xl:mx-0">
            <div className="space-y-6 mb-12">
               <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-md">
                 {post.category}
               </span>
               <h1 className="text-[34px] md:text-[44px] lg:text-[52px] font-bold text-gray-900 leading-[1.1] tracking-[-0.04em]">
                 {post.title}
               </h1>
               <div className="flex items-center gap-4 text-[13px] text-gray-500 font-medium">
                  <div className="flex items-center gap-2">
                     <div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center text-[10px] text-amber-700 font-bold">
                        {post.author.charAt(0)}
                     </div>
                     <span className="text-gray-900">{post.author}</span>
                  </div>
                  <span>&middot;</span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </time>
                  <span>&middot;</span>
                  <span>{post.readTime}</span>
               </div>
            </div>

            <div className="border-t border-gray-100 pt-10">
               {renderContent(post.content)}
            </div>

            {relatedPosts.length > 0 && (
              <div className="mt-20 pt-12 border-t border-gray-100">
                <h2 className="text-[20px] font-bold text-gray-900 tracking-tight mb-8">Continue Reading</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedPosts.map((rp) => (
                    <Link key={rp.slug} href={`/blog/${rp.slug}`} className="group space-y-4">
                       <div className="aspect-video bg-gray-50 border border-gray-100 rounded-2xl" />
                       <div className="space-y-2">
                          <h4 className="text-[16px] font-bold text-gray-900 group-hover:text-amber-700 transition-colors leading-snug">
                             {rp.title}
                          </h4>
                          <span className="text-[12px] text-gray-500 font-medium">{rp.readTime}</span>
                       </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar / TOC */}
          <aside className="hidden xl:block w-64 shrink-0 sticky top-24 self-start">
             <TableOfContents headings={post.headings} />
          </aside>
        </div>
      </div>
    </div>
  );
}
