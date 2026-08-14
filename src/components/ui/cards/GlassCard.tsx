import clsx from "clsx";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className,
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        `
        rounded-[32px]
        border
        border-white/10

        bg-white/[0.06]

        backdrop-blur-3xl

        shadow-[0_20px_80px_rgba(0,0,0,.35)]

        transition-all
        duration-500

        hover:border-[#D4A74B]/30
        hover:bg-white/[0.08]
      `,
        className
      )}
    >
      {children}
    </div>
  );
}