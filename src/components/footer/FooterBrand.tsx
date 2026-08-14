import Link from "next/link";

import { site } from "@/lib/site";

export default function FooterBrand() {
  return (
    <Link href="/" className="group flex items-center gap-4 select-none">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-xl transition-all duration-300 group-hover:border-[var(--accent)]">
        <span className="font-[var(--font-cormorant)] text-xl font-semibold text-white transition-colors duration-300 group-hover:text-[var(--accent)]">
          RS
        </span>
      </div>

      <div className="leading-none">
        <h2 className="font-[var(--font-cormorant)] text-xl tracking-[0.08em] text-white">
          Raman
        </h2>
        <p className="mt-1 text-[10px] uppercase tracking-[0.45em] text-white/50">
          Studio
        </p>
      </div>
    </Link>
  );
}

export function FooterBrandDescription() {
  return (
    <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
      {site.tagline} — {site.description}
    </p>
  );
}
