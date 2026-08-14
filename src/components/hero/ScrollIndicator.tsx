"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
        delay: 1.2,
      }}
      className="
        absolute
        bottom-10
        left-1/2
        z-20
        hidden
        -translate-x-1/2
        xl:flex
        flex-col
        items-center
      "
    >
      {/* Mouse */}

      <div
        className="
          flex
          h-14
          w-8
          justify-center
          rounded-full
          border
          border-white/40
        "
      >
        <motion.div
          animate={{
            y: [0, 14, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
          className="
            mt-2
            h-2
            w-2
            rounded-full
            bg-white/90
            from-white/60
to-transparent
          "
        />
      </div>

      {/* Line */}

      <motion.div
        animate={{
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="
          mt-4
          h-12
          w-px
          bg-gradient-to-b
          from-[#D4A74B]
          to-transparent
        "
      />

      {/* Text */}

      <span
        className="
          mt-4
          text-[10px]
          uppercase
          tracking-[0.35em]
          text-white
drop-shadow-[0_4px_20px_rgba(0,0,0,.35)]
        "
      >
        Scroll
      </span>
    </motion.div>
  );
}