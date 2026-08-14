"use client";

import { ArrowRight } from "lucide-react";

import {
  PrimaryButton,
  SecondaryButton,
} from "@/components/ui/buttons";

export default function HeroButtons() {
  return (
    <div className="mt-14 flex flex-wrap items-center gap-5">
      <PrimaryButton href="#contact">
        <span>Book Session</span>

        <ArrowRight
          size={18}
          className="
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </PrimaryButton>

      <SecondaryButton href="#portfolio">
        <span>View Portfolio</span>

        <ArrowRight
          size={18}
          className="
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </SecondaryButton>
    </div>
  );
}