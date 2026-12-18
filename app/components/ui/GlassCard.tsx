"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionPresets, radius, shadows } from "@/app/design";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className = "",
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : motionPresets.hover.whileHover}
      style={{ borderRadius: radius.xl, boxShadow: shadows.card }}
      transition={{
        duration: 0.25,
      }}
      className={`
        border
        border-white/10
        bg-white/5
        backdrop-blur-3xl
        overflow-hidden
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}