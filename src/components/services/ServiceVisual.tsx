"use client";

import { AnimatePresence, motion, useTransform, type MotionValue } from "framer-motion";

import type { Service } from "@/types/services";

interface ServiceVisualProps {
  service: Service;
  smoothIndex: MotionValue<number>;
}

export default function ServiceVisual({ service, smoothIndex }: ServiceVisualProps) {
  const Icon = service.icon;
  const ringRotate = useTransform(smoothIndex, (v) => v * 18);

  return (
    <div className="relative hidden aspect-square w-[260px] shrink-0 items-center justify-center xl:flex 2xl:w-[320px]">
      {/* slow-turning dashed ring, nudged by scroll */}
      <motion.div
        style={{ rotate: ringRotate }}
        className="absolute inset-0 rounded-full border border-dashed border-[var(--border)]"
      />

      {/* inner static ring */}
      <div className="absolute inset-8 rounded-full border border-[var(--border)] bg-white/50 backdrop-blur-sm" />

      {/* icon medallion, crossfades per service */}
      <AnimatePresence mode="wait">
        <motion.div
          key={service.number}
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.85, rotate: 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#D4A74B] via-[#E2B95E] to-[#B8842C] shadow-[0_20px_50px_rgba(184,138,68,.35)]"
        >
          <Icon size={36} strokeWidth={1.5} className="text-white" />
        </motion.div>
      </AnimatePresence>

      <span className="pointer-events-none absolute -bottom-2 font-[var(--font-cormorant)] text-8xl text-[var(--border)]">
        {service.number}
      </span>
    </div>
  );
}
