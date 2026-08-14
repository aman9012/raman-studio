"use client";

import Link from "next/link";
import clsx from "clsx";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function PrimaryButton({
  href,
  children,
  className,
}: Props) {
  return (
    <Link
      href={href}
      className={clsx(
        `
        group
        inline-flex
        items-center
        justify-center
        gap-3

        rounded-full

        bg-gradient-to-r
        from-[#D4A74B]
        via-[#E0B65C]
        to-[#C88A2C]

        px-10
        py-4

        text-sm
        font-medium
        uppercase
        tracking-[0.22em]

        text-black

        transition-all
        duration-500

        hover:-translate-y-1
        hover:shadow-[0_20px_50px_rgba(212,167,75,.45)]

        active:scale-[0.98]
        `,
        className
      )}
    >
      {children}
    </Link>
  );
}