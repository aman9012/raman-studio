import { Star } from "lucide-react";

interface TestimonialRatingProps {
  rating: number;
}

export default function TestimonialRating({ rating }: TestimonialRatingProps) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          strokeWidth={1.5}
          className={i < rating ? "fill-[var(--accent)] text-[var(--accent)]" : "text-[var(--border)]"}
        />
      ))}
    </div>
  );
}
