import type { Service } from "@/types/services";

interface MobileServiceProgressProps {
  services: Service[];
  activeIndex: number;
}

export default function MobileServiceProgress({
  services,
  activeIndex,
}: MobileServiceProgressProps) {
  return (
    <div className="mb-8 flex items-center gap-2 px-6 lg:hidden">
      {services.map((service, i) => (
        <div key={service.number} className="flex items-center gap-2">
          <span
            className={
              i === activeIndex
                ? "font-[var(--font-cormorant)] text-lg text-[var(--text-primary)]"
                : "text-xs text-[var(--text-muted)]"
            }
          >
            {service.number}
          </span>
          {i < services.length - 1 && (
            <span className="h-px w-4 bg-[var(--border)]" />
          )}
        </div>
      ))}
    </div>
  );
}
