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
    "flex shrink-0 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40";

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-3.5">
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
            ? "border-cyan-300/40 bg-cyan-400/12 text-cyan-200 shadow-[0_0_14px_rgba(6,182,212,0.2)]"
            : "border-transparent bg-transparent text-zinc-500 hover:border-white/10 hover:bg-white/[0.04] hover:text-zinc-200"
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
        className={`${base} h-10 w-10 border-white/[0.09] bg-white/[0.04] text-zinc-200 hover:border-violet-400/35 hover:bg-white/[0.08] hover:text-white`}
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
        className={`${base} h-10 w-10 border-white/[0.09] bg-white/[0.04] text-zinc-200 hover:border-violet-400/35 hover:bg-white/[0.08] hover:text-white`}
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
        aria-pressed={repeatMode !== "off"}
        title="Repeat"
        className={`${base} hidden h-8 w-8 md:flex ${
          repeatMode !== "off"
            ? "border-violet-400/40 bg-violet-500/15 text-violet-200 shadow-[0_0_14px_rgba(139,92,246,0.22)]"
            : "border-transparent bg-transparent text-zinc-500 hover:border-white/10 hover:bg-white/[0.04] hover:text-zinc-200"
        }`}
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
