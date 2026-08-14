"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { Container, Eyebrow, Heading, Section, Text } from "@/components/ui";
import { fadeUp, VIEWPORT } from "@/lib/animations";
import type { GalleryCategory } from "@/types/gallery";

import GalleryFilter from "./GalleryFilter";
import GalleryGrid from "./GalleryGrid";
import GalleryLightbox from "./GalleryLightbox";
import galleryData from "./galleryData";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "all">("all");
  const [activeId, setActiveId] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(galleryData.map((image) => image.category))),
    []
  );

  const filteredImages = useMemo(
    () =>
      activeCategory === "all"
        ? galleryData
        : galleryData.filter((image) => image.category === activeCategory),
    [activeCategory]
  );

  return (
    <Section id="gallery" className="scroll-mt-32 bg-[var(--background)]">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <Eyebrow>Gallery</Eyebrow>
            <Heading as="h2">
              Moments, Framed
            </Heading>
            <Text size="lg" className="mt-4 max-w-lg">
              A curated look at the work — weddings, portraits, products and
              campaigns, shot with the same eye for detail every time.
            </Text>
          </div>

          <GalleryFilter
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-12"
        >
          <GalleryGrid images={filteredImages} onOpen={setActiveId} />
        </motion.div>
      </Container>

      <GalleryLightbox
        images={filteredImages}
        activeId={activeId}
        onClose={() => setActiveId(null)}
        onNavigate={setActiveId}
      />
    </Section>
  );
}
