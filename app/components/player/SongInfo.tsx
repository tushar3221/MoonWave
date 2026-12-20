"use client";

import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";


import { AnimatePresence, motion } from "framer-motion";
import { usePlayer } from "@/app/context/AudioProvider";
import { SONIC_PRESETS } from "@/app/player/sonicEngine";

export default function SongInfo() {
  const { currentSong, sonicMode, spatialOrbit, playbackRate, becaliveExperience } = usePlayer();
  const preset = SONIC_PRESETS[sonicMode];
  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const isBecalive = currentSong.id === "becalive";
  const accent = isBecalive ? identity.accent : preset.accent;

  return (
    <div className="min-w-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentSong.id}-${isBecalive ? becaliveExperience.id : ""}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22 }}
          className="min-w-0"
        >
          <h3
            className="truncate text-sm font-bold tracking-[-0.01em] text-white md:text-[15px]"
          >
            {currentSong.title}
          </h3>

          <p className="mt-0.5 truncate text-[11px] font-medium text-zinc-400 md:text-xs">
            {isBecalive ? identity.label : currentSong.artist}
          </p>

          <div className="mt-1.5 flex min-w-0 items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{
                background: isBecalive ? accent : spatialOrbit ? "#22d3ee" : currentSong.theme.primary,
                boxShadow: `0 0 8px ${isBecalive ? accent : spatialOrbit ? "#22d3ee" : currentSong.theme.primary}`,
              }}
            />

            <span className="truncate text-[9px] font-medium tracking-wide text-zinc-500">
              {isBecalive ? identity.description : currentSong.album}
            </span>

            <span
              className={`${isBecalive ? "!hidden" : ""} hidden shrink-0 rounded-full px-1.5 py-0.5 text-[7px] font-black uppercase tracking-[0.16em] sm:inline-flex`}
              style={{
                borderColor: `${accent}45`,
                background: `${accent}14`,
                color: accent,
              }}
            >
              {isBecalive ? identity.shortLabel : spatialOrbit ? "360°" : preset.shortLabel}
              {playbackRate !== 1 ? ` · ${playbackRate}x` : ""}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
