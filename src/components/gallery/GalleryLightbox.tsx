"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { GalleryImage } from "@/types/gallery";

const CATEGORY_LABELS: Record<GalleryImage["category"], string> = {
  wedding: "Wedding",
  portrait: "Portrait",
  product: "Product",
  commercial: "Commercial",
};

interface GalleryLightboxProps {
  images: GalleryImage[];
  activeId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export default function GalleryLightbox({
  images,
  activeId,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const activeIndex = images.findIndex((image) => image.id === activeId);
  const activeImage = activeIndex >= 0 ? images[activeIndex] : null;

  useEffect(() => {
    if (!activeImage) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        const next = images[(activeIndex + 1) % images.length];
        onNavigate(next.id);
      }
      if (event.key === "ArrowLeft") {
        const prev = images[(activeIndex - 1 + images.length) % images.length];
        onNavigate(prev.id);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, activeIndex, images, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {activeImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X size={18} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate(images[(activeIndex - 1 + images.length) % images.length].id);
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-8"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate(images[(activeIndex + 1) % images.length].id);
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>

          <motion.div
            key={activeImage.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative mx-6 flex max-h-[85vh] max-w-4xl flex-col items-center"
          >
            <div className="relative h-[70vh] w-[85vw] max-w-4xl overflow-hidden rounded-xl sm:w-[75vw]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-4 flex items-center gap-3 text-white/80">
              <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#E2B95E]">
                {CATEGORY_LABELS[activeImage.category]}
              </span>
              <span className="text-sm">{activeImage.alt}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
