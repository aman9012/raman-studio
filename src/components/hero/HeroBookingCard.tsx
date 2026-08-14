"use client";

import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";

export default function HeroBookingCard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 50,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.9,
        delay: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        absolute
        right-14
        top-1/2
        z-20
        hidden
        -translate-y-1/2
        xl:block
      "
    >
      <div
        className="
          relative

          w-[340px]

          overflow-hidden

          rounded-[34px]

          border
          border-white/30

          bg-white/16

          backdrop-blur-[32px]

          shadow-[0_35px_90px_rgba(0,0,0,.16)]
        "
      >
        {/* soft highlight */}

        <div
          className="
            absolute
            inset-0
            pointer-events-none
          "
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,.22), transparent 45%)",
          }}
        />

        {/* gold top line */}

        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4A74B] to-transparent" />

        <div className="relative p-10">

          {/* Header */}

          <div className="flex items-center gap-3">

            <CalendarDays
              size={16}
              className="text-[#D4A74B]"
            />

            <span
              className="
                text-[11px]
                uppercase
                tracking-[0.28em]
                text-white/75
              "
            >
              NOW ACCEPTING
            </span>

          </div>

          {/* Year */}

          <h2
            className="
              mt-7

              font-serif

              text-[56px]

              leading-none

              text-white
            "
          >
            2026
          </h2>

          <p
            className="
              mt-3

              text-[12px]

              uppercase

              tracking-[0.30em]

              text-white/65
            "
          >
            Wedding Bookings
          </p>

          {/* divider */}

          <div className="my-8 h-px bg-white/18" />

          {/* services */}

          <div className="space-y-5">

            {[
              "Destination Weddings",
              "Editorial Couple Sessions",
              "Pre-Wedding Films",
              "Worldwide Travel",
            ].map((service) => (
              <div
                key={service}
                className="flex items-center justify-between"
              >
                <span className="text-[15px] text-white/92">
                  {service}
                </span>

                <div className="h-2 w-2 rounded-full bg-[#D4A74B]" />
              </div>
            ))}

          </div>

          {/* divider */}

          <div className="my-8 h-px bg-white/18" />

          {/* footer */}

          <div className="flex items-center justify-between">

            <div>

              <p
                className="
                  text-[11px]
                  uppercase
                  tracking-[0.26em]
                  text-white/55
                "
              >
                Limited Dates
              </p>

              <p
                className="
                  mt-2

                  text-[15px]

                  text-white/92
                "
              >
                Only 9 dates remaining
              </p>

            </div>

            <button
              className="
                group

                flex

                h-14
                w-14

                items-center
                justify-center

                rounded-full

                bg-white

                text-black

                transition-all
                duration-300

                hover:scale-105
              "
            >
              <ArrowRight
                size={18}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              />
            </button>

          </div>

        </div>
      </div>
    </motion.div>
  );
}