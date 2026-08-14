import clsx from "clsx";

type DividerProps = {
  className?: string;
};

export default function Divider({
  className,
}: DividerProps) {
  return (
    <div
      className={clsx(
        `
        h-px
        w-full
        bg-gradient-to-r
        from-transparent
        via-[var(--border)]
        to-transparent
        `,
        className
      )}
    />
  );
}