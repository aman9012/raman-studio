import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { site } from "@/lib/site";

export default function FooterBottom() {
  const year = new Date().getFullYear();

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
      <p>
        © {year} {site.name}. All rights reserved.
      </p>

      <Link
        href="#hero"
        className="flex items-center gap-2 transition-colors duration-300 hover:text-[var(--accent)]"
      >
        Back to top
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
          <ArrowUp size={14} strokeWidth={1.5} />
        </span>
      </Link>
    </div>
  );
}
