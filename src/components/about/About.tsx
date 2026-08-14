"use client";

import Section from "@/components/ui/layout/Section";

import AboutContent from "./AboutContent";
import AboutImage from "./AboutImage";
import AboutStats from "./AboutStats";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F8F6F2]"
    >
      <Section>
        <div
          className="
            mx-auto
            flex
            max-w-[1400px]
            flex-col
            gap-28

            px-6

            lg:px-10
          "
        >
          <div
            className="
              grid
              items-center
              gap-24

              lg:grid-cols-[1.05fr_.95fr]
            "
          >
            <AboutContent />

            <AboutImage />
          </div>

          <AboutStats />
        </div>
      </Section>
    </section>
  );
}