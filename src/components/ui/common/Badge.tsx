import clsx from "clsx";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Badge({
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        `
        inline-flex
        items-center
        rounded-full
        border
        border-[var(--border)]
        bg-white/70
        px-4
        py-2
        text-[10px]
        font-semibold
        uppercase
        tracking-[0.24em]
        text-[var(--accent)]
        backdrop-blur-md
        `,
        className
      )}
    >
      {children}
    </span>
  );
}