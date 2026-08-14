"use client";

import { motion } from "framer-motion";

import {
  staggerContainer,
  staggerItem,
} from "@/lib/animations";

const stats = [
  {
    value: "250+",
    label: "Weddings Captured",
  },
  {
    value: "12+",
    label: "Years of Experience",
  },
  {
    value: "18",
    label: "Countries Covered",
  },
];

export default function AboutStats() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.45,
      }}
      className="
        border-t
        border-[#E6DFD5]

        pt-20

        grid

        gap-14

        md:grid-cols-3
      "
    >
      {stats.map((item, index) => (
        <motion.div
          key={item.label}
          variants={staggerItem}
          className="
            relative
            text-center
          "
        >
          {/* Divider */}

          {index !== 0 && (
            <div
              className="
                absolute
                left-0
                top-1/2

                hidden

                h-20
                w-px

                -translate-y-1/2

                bg-[#E6DFD5]

                md:block
              "
            />
          )}

          {/* Number */}

          <h3
            className="
              font-serif

              text-[clamp(3.4rem,5vw,5rem)]

              leading-none

              tracking-[-0.05em]

              text-[#1F1F1F]
            "
          >
            {item.value}
          </h3>

          {/* Small Line */}

          <div
            className="
              mx-auto
              mt-6

              h-px
              w-14

              bg-[#D9D1C6]
            "
          />

          {/* Label */}

          <p
            className="
              mt-6

              text-[12px]

              uppercase

              tracking-[0.28em]

              text-[#7C746B]
            "
          >
            {item.label}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}