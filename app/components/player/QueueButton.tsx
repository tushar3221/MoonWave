"use client";

import { ListMusic } from "lucide-react";
import { motion } from "framer-motion";

import { usePlayer } from "@/app/context/AudioProvider";

interface Props {
  onClick?: () => void;
  active?: boolean;
}

export default function QueueButton({
  onClick,
  active = false,
}: Props) {
  const { currentSong } = usePlayer();

  const primary = currentSong.theme.primary;

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      onClick={onClick}
      aria-label="Open queue"
      aria-pressed={active}
      title="Queue"
      className="
        relative flex h-10 w-10
        shrink-0 items-center justify-center
        rounded-full border
        transition-all duration-300
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-white/30
      "
      style={{
        borderColor: active
          ? `${primary}55`
          : "rgba(255,255,255,0.08)",
        background: active
          ? `${primary}12`
          : "rgba(255,255,255,0.035)",
        color: active
          ? primary
          : "rgb(161 161 170)",
      }}
    >
      <ListMusic size={17} strokeWidth={1.8} />

      {active && (
        <span
          className="absolute bottom-1 h-1 w-1 rounded-full"
          style={{
            background: primary,
            boxShadow: `0 0 8px ${primary}`,
          }}
        />
      )}
    </motion.button>
  );
}
