"use client";

import { motion } from "framer-motion";
import {
  Shuffle,
  SkipBack,
  SkipForward,
  Repeat1,
  Repeat2,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import EnergyCore from "./EnergyCore";

export default function Controls() {
  const {
    previousSong,
    nextSong,
    shuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeat,
  } = usePlayer();

  const base =
    "flex shrink-0 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30";

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4">
      {/* Shuffle */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        onClick={toggleShuffle}
        aria-label="Toggle shuffle"
        aria-pressed={shuffle}
        title="Shuffle"
        className={`${base} h-8 w-8 ${
          shuffle
            ? "border-white/20 bg-white/[0.09] text-white"
            : "border-transparent bg-transparent text-zinc-600 hover:border-white/10 hover:bg-white/[0.04] hover:text-zinc-300"
        }`}
      >
        <Shuffle size={14} strokeWidth={1.8} />
      </motion.button>

      {/* Previous */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        onClick={previousSong}
        aria-label="Previous song"
        title="Previous"
        className={`${base} h-10 w-10 border-white/[0.08] bg-white/[0.04] text-zinc-300 hover:border-white/[0.16] hover:bg-white/[0.08] hover:text-white`}
      >
        <SkipBack size={17} fill="currentColor" />
      </motion.button>

      {/* Signature MoonWave Core */}
      <div className="mx-1 flex shrink-0 items-center justify-center">
        <EnergyCore />
      </div>

      {/* Next */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        onClick={nextSong}
        aria-label="Next song"
        title="Next"
        className={`${base} h-10 w-10 border-white/[0.08] bg-white/[0.04] text-zinc-300 hover:border-white/[0.16] hover:bg-white/[0.08] hover:text-white`}
      >
        <SkipForward size={17} fill="currentColor" />
      </motion.button>

      {/* Repeat */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        onClick={toggleRepeat}
        aria-label="Toggle repeat"
        title="Repeat"
        className={`${base} hidden h-8 w-8 border-transparent bg-transparent text-zinc-600 hover:border-white/10 hover:bg-white/[0.04] hover:text-zinc-300 md:flex`}
      >
        {repeatMode === "one" ? (
          <Repeat1 size={14} strokeWidth={1.8} />
        ) : (
          <Repeat2 size={14} strokeWidth={1.8} />
        )}
      </motion.button>
    </div>
  );
}
