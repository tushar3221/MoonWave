"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionPresets } from "@/app/design";

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "glass";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled || reduceMotion ? undefined : motionPresets.button.whileHover}
      whileTap={disabled || reduceMotion ? undefined : motionPresets.button.whileTap}
      className={[
        "relative inline-flex items-center justify-center gap-2 overflow-hidden",
        "h-12 rounded-full px-6 text-sm font-semibold",
        "transition-[box-shadow,background,border-color,color,transform] duration-300",
        "disabled:pointer-events-none disabled:opacity-45",
        variant === "primary"
          ? [
              "border border-white/10",
              "bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-500",
              "text-white",
              "shadow-[0_12px_34px_rgba(124,58,237,.30)]",
              "hover:shadow-[0_16px_45px_rgba(168,85,247,.42)]",
            ].join(" ")
          : [
              "border border-violet-400/20",
              "bg-white/[0.045]",
              "text-white/80",
              "backdrop-blur-xl",
              "hover:border-violet-400/40 hover:bg-violet-500/[0.07] hover:text-white",
              "hover:shadow-[0_12px_35px_rgba(139,92,246,.14)]",
            ].join(" "),
        className,
      ].join(" ")}
    >
      <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white/35 to-transparent" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
