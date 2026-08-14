"use client";

import { motion } from "framer-motion";

import type { GalleryCategory } from "@/types/gallery";

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  wedding: "Weddings",
  portrait: "Portraits",
  product: "Product",
  commercial: "Commercial",
};

interface GalleryFilterProps {
  categories: GalleryCategory[];
  active: GalleryCategory | "all";
  onChange: (category: GalleryCategory | "all") => void;
}

export default function GalleryFilter({
  categories,
  active,
  onChange,
}: GalleryFilterProps) {
  const options: (GalleryCategory | "all")[] = ["all", ...categories];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option === active;
        const label = option === "all" ? "All Work" : CATEGORY_LABELS[option];

        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className="relative rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:text-[var(--text-primary)]"
            style={{
              color: isActive ? "#FFFFFF" : "var(--text-secondary)",
              borderColor: isActive ? "transparent" : "var(--border)",
            }}
          >
            {isActive && (
              <motion.span
                layoutId="gallery-filter-pill"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[var(--text-primary)]"
              />
            )}
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
