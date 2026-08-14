"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";

import type { GalleryImage, GalleryTileSize } from "@/types/gallery";

const SIZE_CLASSES: Record<GalleryTileSize, string> = {
  sm: "col-span-1 row-span-1",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  lg: "col-span-2 row-span-2",
};

const CATEGORY_LABELS: Record<GalleryImage["category"], string> = {
  wedding: "Wedding",
  portrait: "Portrait",
  product: "Product",
  commercial: "Commercial",
};

interface GalleryItemProps {
  image: GalleryImage;
  onOpen: () => void;
}

export default function GalleryItem({ image, onOpen }: GalleryItemProps) {
  return (
    <motion.button
      type="button"
      layout
      layoutId={image.id}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onOpen}
      className={`group relative overflow-hidden rounded-2xl bg-[var(--surface-secondary)] text-left ${SIZE_CLASSES[image.size]}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-white">
          {CATEGORY_LABELS[image.category]}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
          <Expand size={15} strokeWidth={1.5} />
        </span>
      </div>
    </motion.button>
  );
}
