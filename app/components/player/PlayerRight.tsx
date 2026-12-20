"use client";

import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";


import { Sliders, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

import Waveform from "./Waveform";
import FavoriteButton from "./FavoriteButton";
import Volume from "./Volume";
import QueueButton from "./QueueButton";
import ExpandButton from "./ExpandButton";

import { usePlayer } from "@/app/context/AudioProvider";
import { SONIC_PRESETS } from "@/app/player/sonicEngine";
import BecaliveExperienceSelector from "./BecaliveExperienceSelector";

interface Props {
  onQueue: () => void;
  onExpand: () => void;
  sonicOpen?: boolean;
  onToggleSonic?: () => void;
}

export default function PlayerRight({
  onQueue,
  onExpand,
  sonicOpen = false,
  onToggleSonic,
}: Props) {
  const { isPlaying, sonicMode, spatialOrbit, currentSong, becaliveExperience } = usePlayer();
  const [experienceOpen, setExperienceOpen] = useState(false);
  const preset = SONIC_PRESETS[sonicMode];
  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const isBecalive = currentSong?.id === "becalive";
  const indicatorColor = isBecalive
    ? identity.accent
    : spatialOrbit ? "#06B6D4" : "#8B5CF6";

  return (
    <div className="relative flex shrink-0 items-center gap-1.5 lg:gap-2">
      {currentSong?.id === "becalive" && (
        <>
          <button
            type="button"
            onClick={() => setExperienceOpen((open) => !open)}
            aria-label="BECALIVE audio experiences"
            aria-expanded={experienceOpen}
            title="BECALIVE audio experiences"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
              experienceOpen
                ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-200"
                : "border-white/[0.08] bg-white/[0.035] text-violet-200 hover:border-cyan-300/35 hover:text-white"
            }`}
          >
            <Headphones size={16} />
          </button>

          {experienceOpen && (
            <div className="absolute bottom-[calc(100%+14px)] right-0 z-[100] w-[min(340px,calc(100vw-24px))]">
              <BecaliveExperienceSelector variant="compact" />
            </div>
          )}
        </>
      )}

      {/* Quantum Signal Bay */}
      <button
        type="button"
        onClick={onToggleSonic}
        title="Open Sonic Matrix"
        aria-label="Open Sonic Matrix"
        aria-pressed={sonicOpen}
        className={`
          group relative hidden h-[50px] w-[164px]
          items-center overflow-hidden
          rounded-[16px] border px-2.5 text-left transition-all duration-300
          xl:flex xl:w-[186px]
          ${
            sonicOpen
              ? "border-cyan-300/50 bg-cyan-500/12 shadow-[0_0_24px_rgba(6,182,212,0.2)]"
              : "border-violet-400/15 bg-white/[0.03] hover:border-cyan-300/35 hover:bg-white/[0.06]"
          }
        `}
      >
        {/* Ambient signal glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-10 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-opacity"
          style={{
            background: indicatorColor,
            opacity: isPlaying ? 0.22 : 0.1,
          }}
        />

        {/* Telemetry Header */}
        <div className="pointer-events-none absolute inset-x-2.5 top-1.5 z-10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background: indicatorColor,
                boxShadow: `0 0 8px ${indicatorColor}`,
                opacity: isPlaying ? 1 : 0.75,
              }}
            />

            <span className="text-[7px] font-bold uppercase tracking-[0.22em] text-zinc-300/80">
              {isPlaying ? "Neural · Live" : "Quantum · Ready"}
            </span>
          </div>

          <span
            className="text-[7px] font-black uppercase tracking-[0.16em] text-cyan-200"
          >
            {isBecalive ? identity.shortLabel : spatialOrbit ? "360°" : preset.shortLabel}
          </span>
        </div>

        <div className="relative h-full w-full pt-2">
          <Waveform />
        </div>
      </button>

      {/* Compact Sonic DSP trigger on medium-large screens */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        onClick={onToggleSonic}
        aria-label="Open Sonic Matrix"
        aria-pressed={sonicOpen}
        title={`Sonic Matrix (${preset.label})`}
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 xl:hidden ${
          sonicOpen || spatialOrbit
            ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-200 shadow-[0_0_16px_rgba(6,182,212,0.25)]"
            : "border-white/[0.08] bg-white/[0.035] text-zinc-400 hover:border-cyan-300/30 hover:bg-white/[0.07] hover:text-white"
        }`}
      >
        <Sliders size={16} strokeWidth={1.8} />
      </motion.button>

      <FavoriteButton />

      <div className="hidden xl:block">
        <Volume />
      </div>

      <QueueButton onClick={onQueue} />

      <ExpandButton onClick={onExpand} />
    </div>
  );
}
