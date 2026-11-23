"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";

import { usePlayer } from "@/app/context/AudioProvider";

export default function FavoriteButton() {
  const { currentSong, isLiked, toggleLike } = usePlayer();

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={() => toggleLike(currentSong)}
      aria-label={isLiked ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isLiked}
      title={isLiked ? "Remove from favorites" : "Add to favorites"}
      className="
        group relative flex h-10 w-10
        shrink-0 items-center justify-center
        rounded-full border
        transition-all duration-300
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-white/30
      "
      style={{
        borderColor: isLiked
          ? `${currentSong.theme.primary}55`
          : "rgba(255,255,255,0.08)",
        background: isLiked
          ? `${currentSong.theme.primary}12`
          : "rgba(255,255,255,0.035)",
        color: isLiked
          ? currentSong.theme.primary
          : "rgb(161 161 170)",
      }}
    >
      <motion.div
        animate={
          isLiked
            ? { scale: [1, 1.22, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.35 }}
      >
        <Heart
          size={17}
          fill={isLiked ? "currentColor" : "none"}
          strokeWidth={1.8}
        />
      </motion.div>

      {isLiked && (
        <span
          className="absolute inset-0 rounded-full opacity-30 blur-md"
          style={{
            background: currentSong.theme.primary,
          }}
        />
      )}
    </motion.button>
  );
}
