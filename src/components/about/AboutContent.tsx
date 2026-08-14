"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import {
  staggerContainer,
  staggerItem,
} from "@/lib/animations";

import AboutSignature from "./AboutSignature";

export default function AboutContent() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.45,
      }}
      className="max-w-[650px]"
    >
      {/* Eyebrow */}

      <motion.div
        variants={staggerItem}
        className="flex items-center gap-4"
      >
        <span className="h-px w-14 bg-[#CFC5B7]" />

        <span
          className="
            text-[12px]
            font-medium
            uppercase
            tracking-[0.34em]
            text-[#8A8177]
          "
        >
          ABOUT RAMAN STUDIO
        </span>
      </motion.div>

      {/* Heading */}

      <motion.h2
        variants={staggerItem}
        className="
          mt-10

          max-w-[620px]

          font-serif

          text-[clamp(3.2rem,5vw,5.5rem)]

          leading-[0.92]

          tracking-[-0.05em]

          text-[#1F1F1F]
        "
      >
        Every Love Story
        <br />
        Deserves To Be
        <br />
        Remembered Beautifully.
      </motion.h2>

      {/* Paragraph */}

      <motion.p
        variants={staggerItem}
        className="
          mt-10

          max-w-[560px]

          text-[18px]

          leading-9

          text-[#666666]
        "
      >
        At Raman Studio, we believe wedding photography is
        more than capturing beautiful frames. It is about
        preserving emotions, fleeting moments, and genuine
        connections that become priceless memories with time.
      </motion.p>

      {/* Paragraph */}

      <motion.p
        variants={staggerItem}
        className="
          mt-7

          max-w-[560px]

          text-[18px]

          leading-9

          text-[#666666]
        "
      >
        Our editorial approach blends timeless elegance with
        authentic storytelling, creating imagery that feels
        natural today and meaningful decades from now.
      </motion.p>

      {/* Signature */}

      <motion.div
        variants={staggerItem}
        className="mt-14"
      >
        <AboutSignature />
      </motion.div>

      {/* CTA */}

      <motion.div
        variants={staggerItem}
        className="mt-14"
      >
        <button
          className="
            group

            inline-flex

            items-center

            gap-3

            text-[14px]

            font-semibold

            uppercase

            tracking-[0.22em]

            text-[#1F1F1F]

            transition-all
            duration-300

            hover:gap-5
          "
        >
          Explore Portfolio

          <ArrowRight
            size={18}
            className="
              transition-transform
              duration-300

              group-hover:translate-x-1
            "
          />
        </button>

        <div
          className="
            mt-5

            h-px

            w-40

            bg-[#D8D2C7]

            transition-all
            duration-300

            group-hover:w-56
          "
        />
      </motion.div>
    </motion.div>
  );
}