"use client";

import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

import { usePlayer } from "@/app/context/AudioProvider";

export default function Volume() {
  const {
    volume,
    muted,
    setVolume,
    toggleMute,
    currentSong,
  } = usePlayer();

  const percentage = Math.round(volume * 100);

  return (
    <div className="flex items-center gap-2">
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        onClick={toggleMute}
        aria-label={muted ? "Unmute" : "Mute"}
        title={muted ? "Unmute" : "Mute"}
        className="
          flex h-10 w-10 shrink-0
          items-center justify-center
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
        style={
          muted
            ? {
                color: currentSong.theme.primary,
                borderColor: `${currentSong.theme.primary}40`,
              }
            : undefined
        }
      >
        {muted ? (
          <VolumeX size={17} strokeWidth={1.8} />
        ) : (
          <Volume2 size={17} strokeWidth={1.8} />
        )}
      </motion.button>

      <div className="flex items-center gap-2">
        <input
          type="range"
          min={0}
          max={100}
          value={muted ? 0 : percentage}
          onChange={(e) =>
            setVolume(Number(e.target.value) / 100)
          }
          aria-label="Volume"
          className="
            h-1 w-20
            cursor-pointer
            appearance-none
            rounded-full
            bg-white/[0.10]
            accent-white
          "
          style={{
            accentColor: currentSong.theme.primary,
          }}
        />

        <span className="w-8 text-right text-[10px] tabular-nums text-zinc-500">
          {percentage}%
        </span>
      </div>
    </div>
  );
}
