import Link from "next/link";

import { navigation } from "@/lib/navigation";

export default function FooterLinks() {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">
        Explore
      </p>
      <ul className="mt-6 space-y-3">
        {navigation.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="text-sm text-white/70 transition-colors duration-300 hover:text-[var(--accent)]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
