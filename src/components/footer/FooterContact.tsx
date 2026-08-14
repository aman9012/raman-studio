import Link from "next/link";

import { site } from "@/lib/site";

export default function FooterContact() {
  const hasDetails = site.email || site.phone || site.location;

  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/40">
        Contact
      </p>

      {hasDetails ? (
        <ul className="mt-6 space-y-3 text-sm text-white/70">
          {site.email && (
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors duration-300 hover:text-[var(--accent)]"
              >
                {site.email}
              </a>
            </li>
          )}
          {site.phone && (
            <li>
              <a
                href={`tel:${site.phone}`}
                className="transition-colors duration-300 hover:text-[var(--accent)]"
              >
                {site.phone}
              </a>
            </li>
          )}
          {site.location && <li>{site.location}</li>}
        </ul>
      ) : (
        <Link
          href="#contact"
          className="mt-6 inline-block text-sm text-white/70 transition-colors duration-300 hover:text-[var(--accent)]"
        >
          Get in touch →
        </Link>
      )}
    </div>
  );
}
