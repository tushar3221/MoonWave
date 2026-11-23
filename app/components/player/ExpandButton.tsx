"use client";

import { Maximize2 } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  onClick?: () => void;
}

export default function ExpandButton({ onClick }: Props) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      onClick={onClick}
      aria-label="Open expanded player"
      title="Open expanded player"
      className="
        flex h-10 w-10
        shrink-0 items-center justify-center
        rounded-full border
        border-white/[0.08]
        bg-white/[0.035]
        text-zinc-400
        transition-all duration-300
        hover:border-white/[0.16]
        hover:bg-white/[0.07]
        hover:text-white
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-white/30
      "
    >
      <Maximize2 size={16} strokeWidth={1.8} />
    </motion.button>
  );
}
