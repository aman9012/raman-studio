"use client";

import { useRef } from "react";

import { Container } from "@/components/ui";

import MobileServiceProgress from "./MobileServiceProgress";
import ServiceContent from "./ServiceContent";
import ServiceVisual from "./ServiceVisual";
import ServiceWheel from "./ServiceWheel";
import servicesData from "./servicesData";
import useServicesProgress from "./useServicesProgress";

// How much extra scroll distance (in vh) each service step consumes
// while the section is pinned. Lower = faster to scroll through.
const VH_PER_STEP = 85;

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const steps = servicesData.length;

  const { activeIndex, smoothIndex } = useServicesProgress(sectionRef, steps);
  const activeService = servicesData[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-[var(--background)]"
      style={{ height: `calc(100vh + ${(steps - 1) * VH_PER_STEP}vh)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <MobileServiceProgress services={servicesData} activeIndex={activeIndex} />

        <Container className="flex flex-1 items-center gap-6">
          <ServiceWheel
            services={servicesData}
            activeIndex={activeIndex}
            smoothIndex={smoothIndex}
          />

          <ServiceContent service={activeService} activeIndex={activeIndex} />

          <ServiceVisual service={activeService} smoothIndex={smoothIndex} />
        </Container>

        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-[var(--text-muted)] lg:block">
          {activeIndex < steps - 1 ? "Keep Scrolling" : "Continue"}
        </div>
      </div>
    </section>
  );
}
