"use client";

import { AnimatePresence, motion } from "framer-motion";

import { Badge, Eyebrow, Heading, Text } from "@/components/ui";
import type { Service } from "@/types/services";

interface ServiceContentProps {
  service: Service;
  activeIndex: number;
}

export default function ServiceContent({
  service,
  activeIndex,
}: ServiceContentProps) {
  return (
    <div className="flex-1 px-6 sm:px-10 lg:px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <Eyebrow>Service {service.number}</Eyebrow>

          <Heading as="h2" className="lg:text-7xl">
            {service.title[0]}
            <br />
            {service.title[1]}
          </Heading>

          <Text size="lg" className="mt-6 max-w-md">
            {service.description}
          </Text>

          <div className="mt-8 h-px w-16 bg-[var(--accent)]" />

          <div className="mt-8 flex flex-wrap gap-3">
            {service.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
