"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

import DesktopNav from "./DesktopNav";
import MobileMenuButton from "./MobileMenuButton";
import MobileNav from "./MobileNav";
import NavLogo from "./NavLogo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Shrink navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ESC close
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <>
      <header
        className={clsx(
          "fixed left-1/2 top-5 z-[999] w-[92%] max-w-7xl -translate-x-1/2 transition-all duration-500",
          isScrolled && "top-3"
        )}
      >
        <div
          className={clsx(
  "flex items-center justify-between rounded-full border border-white/15 bg-white/20 px-6 backdrop-blur-[20px] shadow-[0_10px_40px_rgba(0,0,0,.25)] transition-all duration-500",
            isScrolled
              ? "h-16 shadow-2xl"
              : "h-20"
          )}
        >
          {/* Logo */}

          <NavLogo />

          {/* Desktop */}

          <DesktopNav />

          {/* Mobile */}

          <MobileMenuButton
            isOpen={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          />
        </div>
      </header>

      <MobileNav
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}