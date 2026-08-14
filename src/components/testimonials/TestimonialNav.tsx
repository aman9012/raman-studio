import { ArrowLeft, ArrowRight } from "lucide-react";

interface TestimonialNavProps {
  total: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function TestimonialNav({
  total,
  activeIndex,
  onSelect,
  onPrev,
  onNext,
}: TestimonialNavProps) {
  return (
    <div className="mt-12 flex items-center justify-center gap-6">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous testimonial"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <ArrowLeft size={16} strokeWidth={1.5} />
      </button>

      <div className="flex items-center gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className="relative flex h-6 w-6 items-center justify-center"
          >
            <span
              className="rounded-full transition-all duration-300"
              style={{
                width: i === activeIndex ? 22 : 6,
                height: 6,
                backgroundColor: i === activeIndex ? "var(--accent)" : "var(--border)",
              }}
            />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next testimonial"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <ArrowRight size={16} strokeWidth={1.5} />
      </button>
    </div>
  );
}
