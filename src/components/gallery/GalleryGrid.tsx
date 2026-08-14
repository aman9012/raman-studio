"use client";

import { AnimatePresence } from "framer-motion";

import type { GalleryImage } from "@/types/gallery";

import GalleryItem from "./GalleryItem";

interface GalleryGridProps {
  images: GalleryImage[];
  onOpen: (id: string) => void;
}

export default function GalleryGrid({ images, onOpen }: GalleryGridProps) {
  return (
    <div className="grid auto-rows-[180px] grid-cols-2 gap-4 [grid-auto-flow:dense] sm:auto-rows-[200px] md:grid-cols-4 lg:auto-rows-[220px] lg:gap-5">
      <AnimatePresence mode="popLayout">
        {images.map((image) => (
          <GalleryItem key={image.id} image={image} onOpen={() => onOpen(image.id)} />
        ))}
      </AnimatePresence>
    </div>
  );
}
