"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  X,
  ArrowRight,
  Camera,
  MessageCircle,
  Mail,
} from "lucide-react";

import { navigation } from "@/lib/navigation";
import useScrollSpy from "@/hooks/useScrollSpy";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({
  isOpen,
  onClose,
}: MobileNavProps) {
  const activeSection = useScrollSpy(
    navigation.map((item) => item.id)
  );

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();

    const section = document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: .35 }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-[998]

              bg-black/30
              backdrop-blur-xl
            "
          />

          {/* Drawer */}

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{
              duration: .45,
              ease: [0.22,1,0.36,1],
            }}
            className="
              fixed
              left-0
              top-0
              z-[999]

              flex
              h-screen
              w-[86%]
              max-w-[380px]
              flex-col

              bg-[#F8F4EE]

              px-8
              pb-8
              pt-10

              shadow-[20px_0_80px_rgba(0,0,0,.15)]
            "
          >
            {/* Close */}

<div className="flex items-center justify-between">

  <div>

    <div
      className="
        flex
        h-14
        w-14
        items-center
        justify-center

        rounded-full

        border
        border-[#D9D0C4]

        bg-white

        text-xl
        font-serif

        text-[#2D2926]
      "
    >
      RS
    </div>

    <h2
      className="
        mt-4

        font-serif

        text-3xl

        text-[#2D2926]
      "
    >
      Raman
    </h2>

    <p
      className="
        mt-1

        text-xs

        uppercase

        tracking-[0.35em]

        text-[#A79A8A]
      "
    >
      Studio
    </p>
  </div>

  <button
    onClick={onClose}
    className="
      flex
      h-12
      w-12
      items-center
      justify-center

      rounded-full

      bg-white

      shadow-md

      transition-all

      duration-300

      hover:rotate-90

      hover:bg-[#D4A74B]

      hover:text-white
    "
  >
    <X size={22} />
  </button>

</div>

<div
  className="
    my-10

    h-px

    bg-[#E6DDD2]
  "
/>

<nav className="flex flex-col gap-2">

  {navigation.map((item) => (

    <Link
      key={item.id}
      href={item.href}
      onClick={(e)=>handleClick(e,item.id)}
      className="
        group

        flex

        items-center

        justify-between

        rounded-2xl

        px-5

        py-5

        transition-all

        duration-300

        hover:bg-white
      "
    >

      <span
        className={
          activeSection===item.id
          ? "font-medium text-[#D4A74B]"
          : "font-medium text-[#2D2926]"
        }
      >

        {item.label}

      </span>

      <ArrowRight
        size={18}
        className="
          transition-transform

          duration-300

          group-hover:translate-x-1
        "
      />

    </Link>

  ))}

</nav>
{/* CTA */}

<div className="mt-10">

  <button
    onClick={() => {
      const section = document.getElementById("contact");

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      onClose();
    }}
    className="
      flex
      w-full
      items-center
      justify-center
      gap-3

      rounded-full

      bg-gradient-to-r
      from-[#D4A74B]
      via-[#E4BC64]
      to-[#C28C2F]

      px-6
      py-4

      text-[13px]
      font-semibold
      uppercase
      tracking-[0.24em]

      text-[#1F1B18]

      transition-all
      duration-300

      hover:-translate-y-1
      hover:shadow-[0_18px_40px_rgba(212,167,75,.35)]
    "
  >
    Book Your Story

    <ArrowRight size={18} />
  </button>

</div>

{/* Footer */}

<div className="mt-auto">

  <div className="my-8 h-px bg-[#E6DDD2]" />

  <div className="flex items-center justify-center gap-8">

    <a
      href="#"
      className="
        flex
        h-12
        w-12
        items-center
        justify-center

        rounded-full

        bg-white

        text-[#2D2926]

        shadow-sm

        transition-all

        duration-300

        hover:bg-[#D4A74B]
        hover:text-white
        hover:-translate-y-1
      "
    >
      <Camera size={20} />
    </a>

    <a
      href="#"
      className="
        flex
        h-12
        w-12
        items-center
        justify-center

        rounded-full

        bg-white

        text-[#2D2926]

        shadow-sm

        transition-all

        duration-300

        hover:bg-[#D4A74B]
        hover:text-white
        hover:-translate-y-1
      "
    >
      <MessageCircle size={20} />
    </a>

    <a
      href="#"
      className="
        flex
        h-12
        w-12
        items-center
        justify-center

        rounded-full

        bg-white

        text-[#2D2926]

        shadow-sm

        transition-all

        duration-300

        hover:bg-[#D4A74B]
        hover:text-white
        hover:-translate-y-1
      "
    >
      <Mail size={20} />
    </a>

  </div>

</div>

</motion.aside>

</>

)}

</AnimatePresence>

);
}