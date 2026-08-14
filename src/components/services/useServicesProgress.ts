"use client";

import { useState, type RefObject } from "react";
import {
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface ServicesProgress {
  /** Integer index of the service whose content should be showing right now. */
  activeIndex: number;
  /** Eased 0 → (steps - 1) float — drives the wheel rotation and visual. */
  smoothIndex: MotionValue<number>;
}

/**
 * Turns scroll position inside a pinned section into service-wheel state.
 *
 * `targetRef` must be the TALL wrapper element (see Services.tsx) — while
 * it's crossing the viewport, scrollYProgress goes 0 → 1, which this hook
 * maps onto the service index range and smooths with a spring so the wheel
 * glides instead of snapping.
 */
export default function useServicesProgress(
    targetRef: RefObject<HTMLElement | null>,
  steps: number
): ServicesProgress {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const continuousIndex = useTransform(scrollYProgress, [0, 1], [0, steps - 1]);
  const smoothIndex = useSpring(continuousIndex, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(steps - 1, Math.max(0, Math.round(value * (steps - 1))));
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  return { activeIndex, smoothIndex };
}
