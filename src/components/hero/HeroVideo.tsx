"use client";

import { motion } from "framer-motion";

export default function HeroVideo() {
  return (
    <motion.video
      autoPlay
      muted
      loop
      playsInline
      aria-hidden="true"
      // TODO: add /public/images/hero-poster.jpg (a still frame from the
      // video, ~1920px wide, compressed). This shows instantly while the
      // video buffers, instead of a blank/black hero on slow connections.
      poster="/images/hero-poster.jpg"
      preload="metadata"
      initial={{
        scale: 1.08,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: 2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        absolute
        inset-0

        h-full
        w-full

        object-cover
        object-center

        will-change-transform

        [filter:brightness(1.04)_contrast(1.12)_saturate(1.03)]
      "
      style={{
        transformOrigin: "center center",
      }}
    >
      <source src="/videos/hero.mp4" type="video/mp4" />

      Your browser does not support the video tag.
    </motion.video>
  );
}