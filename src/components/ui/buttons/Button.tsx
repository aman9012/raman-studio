"use client";

import clsx from "clsx";
import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: boolean;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  icon = false,
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className={clsx(
        "inline-flex items-center justify-center gap-3 rounded-full px-8 py-4",
        "text-sm font-medium uppercase tracking-[0.22em]",
        "transition-all duration-300",
        fullWidth && "w-full",

        variant === "primary" &&
          [
            "bg-gradient-to-r",
            "from-[#D4A74B]",
            "via-[#E2B95E]",
            "to-[#B8842C]",
            "text-black",
            "shadow-[0_12px_40px_rgba(212,167,75,.35)]",
            "hover:shadow-[0_20px_55px_rgba(212,167,75,.45)]",
          ],

        variant === "secondary" &&
          [
            "border",
            "border-white/25",
            "bg-white/5",
            "text-white",
            "backdrop-blur-xl",
            "hover:bg-white/10",
          ],

        className
      )}
      {...props}
    >
      <span>{children}</span>

      {icon && (
        <ArrowRight
          size={16}
          strokeWidth={2}
        />
      )}
    </motion.button>
  );
}