"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";

import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";

export default function FavoriteButton() {
  const { currentSong } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();

  const liked = isFavorite(currentSong.id);

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={() => toggleFavorite(currentSong.id)}
      aria-label={liked ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={liked}
      title={liked ? "Remove from favorites" : "Add to favorites"}
      className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 focus:outline-none"
      style={{
        borderColor: liked
          ? `${currentSong.theme.primary}55`
          : "rgba(255,255,255,0.08)",
        background: liked
          ? `${currentSong.theme.primary}12`
          : "rgba(255,255,255,0.035)",
        color: liked
          ? currentSong.theme.primary
          : "rgb(161 161 170)",
      }}
    >
      <motion.div
        animate={
          liked
            ? { scale: [1, 1.22, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.35 }}
      >
        <Heart
          size={17}
          fill={liked ? "currentColor" : "none"}
          strokeWidth={1.8}
        />
      </motion.div>

      {liked && (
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
