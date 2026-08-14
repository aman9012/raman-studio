"use client";

import HeroVideo from "./HeroVideo";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">
      <HeroVideo />
    </div>
  );
}