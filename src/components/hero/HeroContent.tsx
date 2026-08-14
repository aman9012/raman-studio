"use client";

import { motion } from "framer-motion";

import Container from "@/components/ui/layout/Container";
import { Eyebrow, Heading, Text } from "@/components/ui";

import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <Container className="relative z-20 flex min-h-screen items-center">
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          max-w-[720px]
          pt-24
          lg:pt-12
        "
      >
        {/* Eyebrow */}

        <Eyebrow
          className="
            mb-8

            text-[12px]
            uppercase
            tracking-[0.32em]

            text-white/80
          "
        >
          EDITORIAL PHOTOGRAPHY • CINEMATIC FILMS
        </Eyebrow>

        {/* Heading */}

        <Heading
          as="h1"
          className="
            font-serif

            text-[clamp(4rem,8vw,7.2rem)]

            leading-[0.92]

            tracking-[-0.05em]

            text-white

            drop-shadow-[0_10px_40px_rgba(0,0,0,.45)]
          "
        >
          Moments Fade.
          <br />
          Stories Live Forever.
        </Heading>

        {/* Description */}

        <Text
          className="
            mt-10

            max-w-[600px]

            text-[18px]

            leading-9

            text-white/95

            drop-shadow-[0_6px_20px_rgba(0,0,0,.15)]
          "
        >
          We create timeless wedding photography and cinematic films that
          preserve every emotion with elegance, authenticity and artistic
          storytelling—so every chapter of your love story can be relived for
          generations.
        </Text>

        {/* Buttons */}

        <HeroButtons />

        {/* Stats */}

        <HeroStats />
      </motion.div>
    </Container>
  );
}