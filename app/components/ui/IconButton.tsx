"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionPresets } from "@/app/design";

interface Props {
  icon: React.ReactNode;
  onClick?: () => void;
  label?: string;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}

export default function IconButton({
  icon,
  onClick,
  label,
  active = false,
  disabled = false,
  className = "",
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      whileHover={disabled || reduceMotion ? undefined : motionPresets.button.whileHover}
      whileTap={disabled || reduceMotion ? undefined : motionPresets.button.whileTap}
      className={[
        "group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full",
        "border backdrop-blur-xl",
        "transition-[background,border-color,box-shadow,color] duration-300",
        "disabled:pointer-events-none disabled:opacity-40",
        active
          ? "border-violet-400/35 bg-violet-500/10 text-violet-200 shadow-[0_0_24px_rgba(139,92,246,.16)]"
          : "border-white/8 bg-white/[0.035] text-zinc-400 hover:border-white/15 hover:bg-white/[0.07] hover:text-white",
        className,
      ].join(" ")}
    >
      <span className="pointer-events-none absolute inset-x-2 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent opacity-60" />
      <span className="relative z-10">{icon}</span>
    </motion.button>
  );
}
