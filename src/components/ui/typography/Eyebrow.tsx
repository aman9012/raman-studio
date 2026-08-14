import clsx from "clsx";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Eyebrow({
  children,
  className,
}: EyebrowProps) {
  return (
    <p
      className={clsx(
        "mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]",
        className
      )}
    >
      {children}
    </p>
  );
}