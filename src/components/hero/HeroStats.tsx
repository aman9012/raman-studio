"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "250+",
    label: "WEDDINGS",
  },
  {
    number: "12+",
    label: "YEARS EXPERIENCE",
  },
  {
    number: "18",
    label: "COUNTRIES",
  },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        delay: 0.9,
      }}
      className="
        mt-20
        flex
        flex-wrap
        items-center
        gap-14
        lg:gap-20
      "
    >
      {stats.map((item, index) => (
        <div
          key={item.label}
          className="flex items-center gap-8"
        >
          <div>
            <h3
              className="
                font-serif
                text-[44px]
                leading-none
                text-white
              "
            >
              {item.number}
            </h3>

            <div
              className="
                mt-5
                h-px
                w-14
                bg-[#D4A74B]
              "
            />

            <p
              className="
                mt-4
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-white/65
              "
            >
              {item.label}
            </p>
          </div>

          {index !== stats.length - 1 && (
            <div
              className="
                hidden
                h-20
                w-px
                bg-white/10
                lg:block
              "
            />
          )}
        </div>
      ))}
    </motion.div>
  );
}