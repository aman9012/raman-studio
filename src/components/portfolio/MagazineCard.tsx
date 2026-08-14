"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
    VIEWPORT,
    fadeUp,
} from "@/lib/animations";

interface MagazineCardProps {
    title: string;
    subtitle: string;
    image: string;

    rotate: string;

    width: string;
    height: string;

    top?: string;
    bottom?: string;
    left?: string;
    right?: string;

    index: number;
}

export default function MagazineCard({
    title,
    subtitle,
    image,

    rotate,
    width,
    height,

    top,
    bottom,
    left,
    right,

    index,
}: MagazineCardProps) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            transition={{
                delay: index * 0.12,
                duration: 0.7,
            }}
            style={{
                top,
                bottom,
                left,
                right,
                rotate,
                width,
            }}

            className="
absolute
group
cursor-pointer
"
        >
            {/* Paper */}

            <div
                className="
          overflow-hidden

          rounded-sm

          border

          border-white/10

          bg-white

          p-1

          shadow-[0_45px_90px_rgba(0,0,0,.18)]

          transition-all

          duration-500

          group-hover:-translate-y-4

          group-hover:rotate-1

          group-hover:shadow-[0_50px_90px_rgba(0,0,0,.22)]
        "
            >
                {/* Cover */}

                <div className="relative overflow-hidden">

                    <Image
                        src={image}
                        alt={title}
                        width={500}
                        height={700}
                        style={{
                            height,
                        }}

                        className="
w-full
object-cover

transition-transform
duration-700

group-hover:scale-105
"
                    />

                    {/* Magazine Name */}

                    <div
                        className="
              absolute

              left-5
              right-5
              top-4

              flex

              justify-between
            "
                    >
                        <div>
                            <h3
                                className="
                  font-serif

                  text-[56px]

                  leading-none

                  tracking-[-0.05em]

                  text-[#91A4BA]
                "
                            >
                                RAMAN
                            </h3>

                            <p
                                className="
                  ml-1

                  mt-1

                  text-[11px]

                  uppercase

                  tracking-[0.32em]

                  text-[#8FA4BC]
                "
                            >
                                Magazine
                            </p>
                        </div>
                    </div>

                    {/* Bottom Content */}

                    <div
                        className="
              absolute

              inset-x-0

              bottom-0

              bg-gradient-to-t

              from-black/45

              via-black/10

              to-transparent

              p-6
            "
                    >
                        <h4
                            className="
                max-w-[190px]

                text-[24px]

                font-light

                uppercase

                leading-tight

                tracking-[0.04em]

                text-white
              "
                        >
                            {title}
                        </h4>

                        <p
                            className="
                mt-3

                text-[14px]

                leading-6

                text-white/90
              "
                        >
                            {subtitle}
                        </p>

                        <div
                            className="
                mt-5

                h-px

                w-10

                bg-white/80
              "
                        />
                    </div>

                </div>

            </div>

        </motion.div>
    );
}