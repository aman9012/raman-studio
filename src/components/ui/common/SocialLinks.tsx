import Link from "next/link";

import {
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

type SocialLinksProps = {
  direction?: "row" | "column";
  className?: string;
};

export default function SocialLinks({
  direction = "row",
  className = "",
}: SocialLinksProps) {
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
      <Link
        href="#"
        className="transition duration-300 hover:text-[var(--accent)] hover:-translate-y-1"
      >
        <FaInstagram size={22} />
      </Link>

      <Link
        href="#"
        className="transition duration-300 hover:text-[var(--accent)] hover:-translate-y-1"
      >
        <FaWhatsapp size={22} />
      </Link>

      <Link
        href="#"
        className="transition duration-300 hover:text-[var(--accent)] hover:-translate-y-1"
      >
        <FaYoutube size={22} />
      </Link>

      <Link
        href="#"
        className="transition duration-300 hover:text-[var(--accent)] hover:-translate-y-1"
      >
        <MdEmail size={22} />
      </Link>
    </div>
  );
}