"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { fadeRight } from "@/lib/animations";

export default function AboutImage() {
  return (
    <motion.div
      variants={fadeRight}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.35,
      }}
      className="
        relative
        flex
        justify-center
        lg:justify-end
      "
    >
      {/* Soft Background Panel */}

      <div
        className="
          absolute

          -left-10
          top-10

          h-[90%]
          w-[88%]

          rounded-[44px]

          bg-[#ECE6DD]
        "
      />

      {/* Main Editorial Image */}

      <div
        className="
          group

          relative

          z-10

          overflow-hidden

          rounded-[40px]

          bg-white

          shadow-[0_35px_80px_rgba(15,23,42,.10)]
        "
      >
        <Image
          src="/images/about/About.png"
          alt="Raman, founder of Raman Studio, portrait"
          width={700}
          height={980}
          priority
          className="
            h-[760px]

            w-[540px]

            object-cover

            transition-transform

            duration-700

            ease-out

            group-hover:scale-[1.035]
          "
        />
      </div>

      {/* Editorial Border */}

      <div
        className="
          absolute

          -right-6
          bottom-10

          h-[82%]
          w-[82%]

          rounded-[40px]

          border

          border-[#DDD5C8]
        "
      />
    </motion.div>
  );
}