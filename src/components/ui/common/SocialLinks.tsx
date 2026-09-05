import Link from "next/link";

import {
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

import { site } from "@/lib/site";

type SocialLinksProps = {
  direction?: "row" | "column";
  className?: string;
};

export default function SocialLinks({
  direction = "row",
  className = "",
}: SocialLinksProps) {
  const links = [
    { href: site.instagram, label: "Instagram", Icon: FaInstagram },
    { href: site.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
    { href: site.youtube, label: "YouTube", Icon: FaYoutube },
    {
      href: site.email ? `mailto:${site.email}` : "",
      label: "Email",
      Icon: MdEmail,
    },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <div
      className={`
        flex
        ${
          direction === "row"
            ? "flex-row gap-5"
            : "flex-col gap-6"
        }
        ${className}
      `}
    >
      {links.map(({ href, label, Icon }) => (
        <Link
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="transition duration-300 hover:text-[var(--accent)] hover:-translate-y-1"
        >
          <Icon size={22} />
        </Link>
      ))}
    </div>
  );
}
