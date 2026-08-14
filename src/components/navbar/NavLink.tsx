"use client";

import Link from "next/link";
import clsx from "clsx";
import type { ReactNode, MouseEvent } from "react";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  active?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export default function NavLink({
  href,
  children,
  active = false,
  onClick,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        "group relative flex items-center justify-center",
        "py-2",
        "text-[12px]",
        "font-medium",
        "uppercase",
        "tracking-[0.22em]",
        "transition-all duration-300",
        active
          ? "text-[#D4A74B]"
          : "text-white/80 hover:text-white"
      )}
    >
      {children}

      <span
        className={clsx(
          "absolute -bottom-[8px] left-0",
          "h-[2px] w-full",
          "rounded-full",
          "bg-[#D4A74B]",
          "origin-left",
          "transition-transform duration-300",
          active
            ? "scale-x-100"
            : "scale-x-0 group-hover:scale-x-100"
        )}
      />
    </Link>
  );
}