import { ReactNode } from "react";
import clsx from "clsx";

type GlassProps = {
  children: ReactNode;
  className?: string;
};

export default function Glass({
  children,
  className,
}: GlassProps) {
  return (
    <div
      className={clsx(
        `
        rounded-full
        border
        border-white/15
        bg-white/10
        backdrop-blur-2xl
        shadow-[0_12px_40px_rgba(0,0,0,0.08)]
        transition-all
        duration-300
        `,
        className
      )}
    >
      {children}
    </div>
  );
}