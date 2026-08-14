"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

import type { Service } from "@/types/services";

const RADIUS = 300; // circle radius in px
const CENTER_X = -150; // how far left of the wheel's own edge the circle's center sits
const STEP_DEG = 30; // angular spacing between two consecutive service numbers

interface ServiceWheelProps {
  services: Service[];
  activeIndex: number;
  smoothIndex: MotionValue<number>;
}

export default function ServiceWheel({
  services,
  activeIndex,
  smoothIndex,
}: ServiceWheelProps) {
  return (
    <div
      className="relative hidden h-full w-[200px] shrink-0 lg:block"
      aria-hidden="true"
    >
      <span className="absolute left-8 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--text-muted)]">
        Our Services
      </span>

      <div
        className="absolute rounded-full border border-[var(--border)]"
        style={{
          width: RADIUS * 2,
          height: RADIUS * 2,
          left: CENTER_X - RADIUS,
          top: `calc(50% - ${RADIUS}px)`,
        }}
      />

      {services.map((service, i) => (
        <WheelItem
          key={service.number}
          service={service}
          index={i}
          isActive={i === activeIndex}
          smoothIndex={smoothIndex}
        />
      ))}
    </div>
  );
}

function WheelItem({
  service,
  index,
  isActive,
  smoothIndex,
}: {
  service: Service;
  index: number;
  isActive: boolean;
  smoothIndex: MotionValue<number>;
}) {
  // Position (left/top are positional CSS, so they never fight with the
  // Tailwind translate class below — both can safely apply at once).
  const left = useTransform(smoothIndex, (v) => {
    const angle = ((index - v) * STEP_DEG * Math.PI) / 180;
    return CENTER_X + RADIUS * Math.cos(angle);
  });
  const top = useTransform(smoothIndex, (v) => {
    const angle = ((index - v) * STEP_DEG * Math.PI) / 180;
    return `calc(50% + ${RADIUS * Math.sin(angle)}px)`;
  });

  // Rotation + fade live on an INNER element so framer-motion's own
  // transform never overwrites the outer element's centering transform.
  const rotate = useTransform(smoothIndex, (v) =>
    isActive ? 0 : (index - v) * STEP_DEG * 0.4
  );
  const opacity = useTransform(smoothIndex, (v) =>
    isActive ? 1 : Math.max(0.25, 1 - Math.abs(index - v) * 0.45)
  );

  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left, top }}
    >
      <motion.div
        className="flex items-center gap-3"
        style={{ rotate, opacity }}
      >
        {isActive && (
          <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
        )}
        <span
          className={
            isActive
              ? "font-[var(--font-cormorant)] text-4xl leading-none text-[var(--text-primary)]"
              : "text-sm font-medium text-[var(--text-muted)]"
          }
        >
          {service.number}
        </span>
      </motion.div>
    </motion.div>
  );
}
