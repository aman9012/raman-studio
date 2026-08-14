"use client";

import type { MouseEvent } from "react";

import { navigation } from "@/lib/navigation";
import useScrollSpy from "@/hooks/useScrollSpy";

import NavLink from "./NavLink";

export default function DesktopNav() {
  
  const activeSection = useScrollSpy(
  navigation.map((item) => item.id)
);
  
  
  const handleNavigation = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();

    const section = document.getElementById(sectionId);

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(
      null,
      "",
      `#${sectionId}`
    );
  };

  return (
    <nav className="hidden items-center gap-12 lg:flex">
      {/* Navigation */}

      <div className="flex items-center gap-10">
        {navigation.map((item) => (
          <NavLink
            key={item.id}
            href={item.href}
            active={activeSection === item.id}
            onClick={(e) =>
              handleNavigation(e, item.id)
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* CTA */}

      <button
        onClick={() => {
          const contact =
            document.getElementById("contact");

          if (!contact) return;

          contact.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }}
        className="
          ml-4
          rounded-full

          bg-gradient-to-r
          from-[#D4A74B]
          via-[#E1B960]
          to-[#B8842C]

          px-8
          py-3

          text-[12px]
          font-semibold
          uppercase
          tracking-[0.24em]

          text-black

          transition-all
          duration-300

          hover:-translate-y-1
          hover:shadow-[0_18px_40px_rgba(212,167,75,.35)]
        "
      >
        Book Your Story
      </button>
    </nav>
);
}