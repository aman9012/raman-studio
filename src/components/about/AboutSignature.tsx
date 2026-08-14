"use client";

import { motion } from "framer-motion";

export default function AboutSignature() {
  return (
    <div className="pt-2">
      {/* Signature */}

      <h3
        className="
          font-serif
          italic

          text-[42px]

          leading-none

          tracking-tight

          text-[#2C2C2C]
        "
      >
        Raman
      </h3>

      <div
        className="
          mt-4

          h-px

          w-16

          bg-[#D8D2C7]
        "
      />

      <p
        className="
          mt-5

          text-[13px]

          uppercase

          tracking-[0.26em]

          text-[#8A8177]
        "
      >
        Founder · Raman Studio
      </p>
    </div>
  );
}