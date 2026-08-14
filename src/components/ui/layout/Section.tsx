import clsx from "clsx";
import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  withPadding?: boolean;
}

export default function Section({
  id,
  children,
  className,
  withPadding = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative overflow-hidden",
        withPadding && "py-24 lg:py-32",
        className
      )}
    >
      {children}
    </section>
  );
}