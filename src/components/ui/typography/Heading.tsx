import clsx from "clsx";
import { ReactNode } from "react";

type HeadingProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
};

export default function Heading({
  children,
  as = "h2",
  className,
}: HeadingProps) {
  const Component = as;

  const sizes = {
    h1: "text-5xl md:text-7xl lg:text-8xl",
    h2: "text-4xl md:text-6xl",
    h3: "text-3xl md:text-5xl",
    h4: "text-2xl md:text-3xl",
  };

  return (
    <Component
      className={clsx(
        "font-[var(--font-cormorant)] font-light leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)]",
        sizes[as],
        className
      )}
    >
      {children}
    </Component>
  );
}