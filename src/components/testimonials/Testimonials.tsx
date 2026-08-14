"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Container, Eyebrow, Heading, Section } from "@/components/ui";

import TestimonialCard from "./TestimonialCard";
import TestimonialNav from "./TestimonialNav";
import testimonialsData from "./testimonialsData";

const AUTOPLAY_DELAY = 6000;

const slideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -40 : 40 }),
};

export default function Testimonials() {
  const total = testimonialsData.length;
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const isPaused = useRef(false);

  const goTo = useCallback(
    (index: number) => {
      const nextIndex = (index + total) % total;
      setSlide(([current]) => [nextIndex, nextIndex > current ? 1 : -1]);
    },
    [total]
  );

  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused.current) handleNext();
    }, AUTOPLAY_DELAY);

    return () => clearInterval(interval);
  }, [handleNext]);

  return (
    <Section id="testimonials" className="scroll-mt-32 bg-[var(--surface-secondary)]">
      <Container>
        <div className="text-center">
          <Eyebrow className="text-center">Testimonials</Eyebrow>
          <Heading as="h2" className="text-center">
            Kind Words
          </Heading>
        </div>

        <div
          className="relative mt-16 min-h-[340px] sm:min-h-[280px]"
          onMouseEnter={() => (isPaused.current = true)}
          onMouseLeave={() => (isPaused.current = false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={testimonialsData[activeIndex].id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <TestimonialCard testimonial={testimonialsData[activeIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <TestimonialNav
          total={total}
          activeIndex={activeIndex}
          onSelect={goTo}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </Container>
    </Section>
  );
}
