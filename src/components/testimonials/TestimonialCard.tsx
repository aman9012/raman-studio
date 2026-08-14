import Image from "next/image";

import type { Testimonial } from "@/types/testimonial";

import TestimonialRating from "./TestimonialRating";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="relative mx-auto max-w-3xl text-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 select-none font-[var(--font-cormorant)] text-[180px] leading-none text-[var(--accent)]/15"
      >
        &ldquo;
      </span>

      <p className="relative font-[var(--font-cormorant)] text-2xl font-light leading-snug tracking-[-0.01em] text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
        {testimonial.quote}
      </p>

      <div className="mt-10 flex flex-col items-center gap-3">
        <div className="relative h-14 w-14 overflow-hidden rounded-full bg-[var(--surface-secondary)]">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{testimonial.name}</p>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {testimonial.role}
          </p>
        </div>

        <TestimonialRating rating={testimonial.rating} />
      </div>
    </div>
  );
}
