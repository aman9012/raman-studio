"use client";

import Link from "next/link";
import clsx from "clsx";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function SecondaryButton({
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

        border
        border-white/40

        bg-white/5

        backdrop-blur-xl

        px-10
        py-4

        text-sm
        font-medium
        uppercase
        tracking-[0.22em]

        text-white

        transition-all
        duration-500

        hover:bg-white/10
        hover:border-white/80
        hover:-translate-y-1

        active:scale-[0.98]
        `,
        className
      )}
    >
      {children}
    </Link>
  );
}