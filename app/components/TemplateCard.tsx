import Link from "next/link";
import type { Template } from "@/app/lib/templates";

export default function TemplateCard({ template }: { template: Template }) {
  return (
    <Link href={`/templates/${template.slug}`} className="group block h-full">
      <div className="h-full border border-gray-100 rounded-xl bg-white p-5 hover:border-amber-200 hover:shadow-[0_4px_20px_rgba(180,83,9,0.07)] transition-all duration-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
            <span className="font-mono text-[10px] font-bold text-amber-700">
              {template.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
            </span>
          </div>
          <span className="font-mono text-[10px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
            {template.category}
          </span>
        </div>

        <h3 className="text-[14px] font-semibold text-gray-900 tracking-[-0.01em] mb-1.5 group-hover:text-amber-700 transition-colors">
          {template.name}
        </h3>

        <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-2 mb-4">
          {template.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5">
            {template.tech.slice(0, 2).map((t) => (
              <span key={t} className="text-[10px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
                {t}
              </span>
            ))}
            {template.tech.length > 2 && (
              <span className="text-[10px] text-gray-300">+{template.tech.length - 2}</span>
            )}
          </div>
          <span className="text-[11px] text-amber-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            View &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
