import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-gray-50/50">
      <div className="mx-auto max-w-[1120px] px-5 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="w-[18px] h-[18px] bg-[#F59E0B] rounded-[3px] flex items-center justify-center">
                <span className="text-[9px] font-bold text-white leading-none">A</span>
              </div>
              <span className="text-[14px] font-semibold text-gray-900 tracking-[-0.02em]">Axura</span>
            </Link>
            <p className="text-[12px] text-gray-400 leading-relaxed max-w-[180px]">
              Open-source Next.js templates for developers who ship.
            </p>
          </div>

          {[
            {
              title: "Product",
              links: [
                { href: "/templates", label: "Templates" },
                { href: "/blog", label: "Blog" },
              ],
            },
            {
              title: "Stack",
              links: [
                { href: "https://nextjs.org", label: "Next.js", ext: true },
                { href: "https://prisma.io", label: "Prisma", ext: true },
                { href: "https://stripe.com", label: "Stripe", ext: true },
                { href: "https://resend.com", label: "Resend", ext: true },
              ],
            },
            {
              title: "Connect",
              links: [
                { href: "https://github.com", label: "GitHub", ext: true },
                { href: "https://twitter.com", label: "Twitter", ext: true },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-semibold text-gray-900 uppercase tracking-wider mb-3">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((l) =>
                  "ext" in l && l.ext ? (
                    <li key={l.label}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer"
                        className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors">{l.label}</a>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors">{l.label}</Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
          <p className="text-[11px] text-gray-400">&copy; {new Date().getFullYear()} Axura. MIT License.</p>
          <p className="text-[11px] text-gray-400">Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
