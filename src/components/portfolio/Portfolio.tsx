"use client";

import Image from "next/image";

import Section from "@/components/ui/layout/Section";

import PortfolioMagazine from "./PortfolioMagazine";


export default function Portfolio() {
  return (
    <section
  id="portfolio"
  className="
    relative
    overflow-hidden
    bg-[#F8F6F2]
    py-32
  "
>
  {/* Background */}
  <div
    className="
      absolute
      inset-0
      -z-10
    "
  >
    <Image
      src="/images/portfolio/background.jpg"
      alt=""
      fill
      sizes="100vw"
      quality={60}
      className="
        object-cover
        object-center
      "
    />

    <div
      className="
        absolute
        inset-0

        bg-gradient-to-r
        from-[#F8F6F2]/88
        via-[#F8F6F2]/35
        to-transparent
      "
    />
  </div>

  {/* Portfolio Content */}
  <PortfolioMagazine />

  
</section>
  );
}