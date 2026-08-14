import type { ReactNode } from "react";

interface ContactFieldProps {
  label: string;
  children: ReactNode;
}

export default function ContactField({ label, children }: ContactFieldProps) {
  return (
    <label className="block">
      <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--text-muted)]">
        {label}
      </span>
      <div className="mt-3">{children}</div>
    </label>
  );
}
