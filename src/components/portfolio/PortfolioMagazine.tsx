"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  VIEWPORT,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";

import MagazineCard from "./MagazineCard";


export default function PortfolioMagazine() {
  return (
    <section
  className="
    relative

    min-h-screen

    overflow-hidden
  "
>

      {/* Background */}
      {/*
        This used to be a Tailwind arbitrary-value background-image
        utility class pointing at background.png, which loads the raw
        PNG at full resolution with no lazy-loading, no responsive sizing,
        and no modern-format (WebP/AVIF) conversion — next/image handles
        all three automatically.

        NOTE: this section (PortfolioMagazine) and the parent Portfolio
        section both render a full-bleed background image on top of each
        other (background.png here, background.jpg in Portfolio.tsx).
        That's very likely an unintentional double image load — worth
        checking in the browser whether you actually need both, since
        each one adds real bytes.
      */}

      <div className="absolute inset-0">
        <Image
          src="/images/portfolio/background.png"
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className="object-cover object-center"
        />
      </div>

      {/* White Overlay */}

      <div
        className="
          absolute
          inset-0

          bg-gradient-to-r

from-[#F8F6F2]/88

via-[#F8F6F2]/38

to-transparent
        "
      />

      {/* Blue Glow */}

      <div
        className="
          absolute

          right-0
          top-0

          h-[520px]
w-[520px]

          rounded-full

          bg-[#AFC4DB]/10

          blur-[140px]
        "
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="
relative
z-10

mx-auto

grid

max-w-[1450px]

grid

grid-cols-1

xl:grid-cols-[0.9fr_1.1fr]

items-center

gap-16

xl:gap-10

px-6

md:px-10

xl:px-12
"
      >
        {/* LEFT */}

        <div className="max-w-[520px]">

          <motion.p
            variants={staggerItem}
            className="
              text-[14px]

              uppercase

              tracking-[0.35em]

              text-[#232323]
            "
          >
            RAMAN STUDIO
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="
              mt-8

              h-px
              w-44

              bg-[#A7B9CE]
            "
          />

          <motion.p
            variants={staggerItem}
            className="
              mt-12

              font-script

              text-[58px]

              text-[#91A8C1]
            "
          >
            Portfolio
          </motion.p>

          <motion.h2
            variants={staggerItem}
            className="
              mt-4

              font-serif

              text-[clamp(4rem,6vw,6.5rem)]

              leading-[0.92]

              tracking-[-0.05em]

              text-[#202020]
            "
          >
            Your Story,
            <br />
            Beautifully Told
          </motion.h2>

          <motion.div
            variants={staggerItem}
            className="
              mt-12

              h-px
              w-16

              bg-[#A7B9CE]
            "
          />

          <motion.p
            variants={staggerItem}
            className="
              mt-10

              text-[22px]

              leading-10

              text-[#4F4F4F]
            "
          >
            Honest moments.
            Genuine emotions.
            <br />
            Captured with heart,
            crafted as art.
          </motion.p>

          <motion.button
            variants={staggerItem}
            className="
              group

              mt-20

              flex

              items-center

              gap-5

              text-[15px]

              uppercase

              tracking-[0.30em]

              text-[#89A7C7]
            "
          >
            Explore Portfolio

            <span
              className="
                transition-transform
                duration-300

                group-hover:translate-x-2
              "
            >
              →
            </span>
          </motion.button>

        </div>

        {/* RIGHT */}

        <div
          className="
    relative

    h-[760px]

w-full

max-w-[620px]

mx-auto

mx-auto

    shrink-0
  "
        >
          <MagazineCard
            index={0}
            title="Coastal Romance"
            subtitle="Love by the sea."
            image="/images/portfolio/portfolio-01.png"
            rotate="-8deg"
            top="90px"
            left="10px"
            width="260px"
            height="270px"
          />

          <MagazineCard
            index={1}
            title="The Perfect Celebration"
            subtitle="Thoughtfully in every detail."
            image="/images/portfolio/portfolio-02.png"
            rotate="5deg"
            top="50px"
            right="70px"
            width="240px"
            height="250px"
          />

          <MagazineCard
            index={2}
            title="Effortlessly Elegant"
            subtitle="Timeless as true."
            image="/images/portfolio/portfolio-03.png"
            rotate="-4deg"
            bottom="35px"
            left="10px"
            width="260px"
            height="290px"
          />

          <MagazineCard
            index={3}
            title="Every Detail Matters"
            subtitle="The little things make everything."
            image="/images/portfolio/portfolio-04.png"
            rotate="3deg"
            bottom="20px"
            right="60px"
            width="240px"
            height="270px"
          />
        </div>



      </motion.div>
    </section>
  );
}