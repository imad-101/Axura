import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { templates, getTemplateBySlug } from "@/app/lib/templates";
import EmailGate from "@/app/components/EmailGate";

export async function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplateBySlug(slug);
  if (!t) return {};
  return {
    title: `${t.name} — Next.js Template`,
    description: t.description,
    openGraph: { title: `${t.name} | Axura`, description: t.description },
  };
}

export default async function TemplateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  return (
    <div className="w-full bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100">
        <div className="mx-auto max-w-[1120px] px-5 py-4">
          <nav className="flex items-center gap-2 text-[12px] text-gray-500">
            <Link href="/templates" className="hover:text-gray-900 transition-colors">Templates</Link>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            <span className="text-gray-900 font-medium">{template.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-[1120px] px-5 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-20">
          
          {/* Main Content */}
          <div className="space-y-10">
            {/* Hero / Header Area */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                  {template.category}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  {template.price}
                </span>
              </div>
              <h1 className="text-[36px] md:text-[44px] font-bold text-gray-900 tracking-[-0.03em] leading-tight">
                {template.name}
              </h1>
              <p className="text-[16px] text-gray-600 leading-relaxed max-w-2xl">
                {template.description}
              </p>
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
              <div className="aspect-[16/10] bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden group relative">
                 <div className="absolute inset-0 flex items-center justify-center bg-white/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <a href={template.previewUrl} target="_blank" rel="noopener noreferrer" className="bg-gray-900 text-white text-[13px] font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2 hover:bg-gray-800 transition-all">
                       Live Preview
                       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>
                 </div>
                 <div className="w-full h-full flex flex-col items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-center mb-4">
                      <span className="font-mono text-2xl font-bold text-amber-700">
                        {template.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-gray-500 uppercase tracking-[0.2em]">{template.name} Viewport</p>
                 </div>
              </div>

              <div className="flex items-center gap-4">
                <a href={template.previewUrl} target="_blank" rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-2 text-[13px] font-semibold text-gray-700 border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Demo
                </a>
                <a href={template.githubUrl} target="_blank" rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-2 text-[13px] font-semibold text-gray-700 border border-gray-200 py-3 rounded-xl hover:bg-gray-50 transition-all">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  Repository
                </a>
              </div>
            </div>

            {/* Documentation / Details Placeholder */}
            <div className="prose prose-amber max-w-none">
               <h2 className="text-[20px] font-bold text-gray-900 border-b border-gray-100 pb-3 mb-6">Template Overview</h2>
               <p className="text-gray-600 leading-loose">
                 This template is built with maximum performance and developer experience in mind. It includes pre-configured authentication, database schema, and payment processing out of the box. Simply clone the repository, set your environment variables, and you're ready to deploy.
               </p>
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 list-none p-0">
                  <li className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50/50">
                     <span className="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-amber-600 shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 7L12 3 4 7m16 5l-8 4-8-4m16 5l-8 4-8-4"/></svg>
                     </span>
                     <div>
                        <p className="text-[14px] font-bold text-gray-900">Modular Architecture</p>
                        <p className="text-[12px] text-gray-600 mt-1">Scale your application easily with a clean project structure.</p>
                     </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50/50">
                     <span className="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center text-amber-600 shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                     </span>
                     <div>
                        <p className="text-[14px] font-bold text-gray-900">Type Safe</p>
                        <p className="text-[12px] text-gray-600 mt-1">Fully typed components and configuration for robust code.</p>
                     </div>
                  </li>
               </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-8">
            <div className="bg-gray-50/50 border border-gray-100 rounded-2xl p-6 space-y-6">
               <div className="space-y-4">
                  <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Pricing</p>
                  <div className="flex items-end gap-1">
                     <span className="text-[28px] font-bold text-gray-900 leading-none">Free</span>
                     <span className="text-[13px] text-gray-500 line-through mb-0.5 opacity-70">$49.00</span>
                  </div>
               </div>

               <div className="space-y-4 pt-6 border-t border-gray-200/60">
                 <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Technologies</p>
                 <div className="flex flex-wrap gap-2">
                   {template.tech.map((t) => (
                     <span key={t} className="text-[11px] font-semibold text-gray-700 bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
                       {t}
                     </span>
                   ))}
                 </div>
               </div>

               <div className="space-y-4 pt-6 border-t border-gray-200/60">
                  <a href={template.githubUrl} target="_blank" rel="noopener noreferrer" 
                    className="w-full bg-amber-600 text-white font-bold text-[14px] py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-amber-700 shadow-sm shadow-amber-600/10 transition-all">
                    Download Template
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  </a>
               </div>
            </div>

            <EmailGate />
          </aside>
        </div>
      </div>
    </div>
  );
}
