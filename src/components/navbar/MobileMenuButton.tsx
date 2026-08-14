"use client";

import { Menu, X } from "lucide-react";

interface MobileMenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function MobileMenuButton({
  isOpen,
  onClick,
}: MobileMenuButtonProps) {
  return (
    <button
      type="button"
      aria-label="Toggle navigation"
      aria-expanded={isOpen}
      onClick={onClick}
      className="
        relative
        z-[100]
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-full
        border
        border-white/10
        bg-white/10
        text-white
        backdrop-blur-xl
        transition-all
        duration-300
        hover:bg-white/20
        active:scale-95
        lg:hidden
      "
    >
      <span
        className={`
          absolute
          transition-all
          duration-300
          ${isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}
        `}
      >
        <Menu size={22} strokeWidth={1.8} />
      </span>

      <span
        className={`
          absolute
          transition-all
          duration-300
          ${isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}
        `}
      >
        <X size={22} strokeWidth={1.8} />
      </span>
    </button>
  );
}