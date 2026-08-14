import clsx from "clsx";
import { ReactNode } from "react";

type TextProps = {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: "primary" | "secondary" | "muted";
};

export default function Text({
  children,
  className,
  size = "md",
  color = "secondary",
}: TextProps) {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const colors = {
    primary: "text-[var(--text-primary)]",
    secondary: "text-[var(--text-secondary)]",
    muted: "text-[var(--text-muted)]",
  };

  return (
    <p
      className={clsx(
        "leading-8",
        sizes[size],
        colors[color],
        className
      )}
    >
      {children}
    </p>
  );
}