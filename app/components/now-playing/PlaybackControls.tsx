"use client";

import { motion } from "framer-motion";
import {
  SkipBack,
  SkipForward,
  Play,
  Pause,
  Shuffle,
  Repeat2,
  Repeat1,
  Volume2,
  Heart,
  Waves,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";
import { formatTime } from "@/app/utils/formatTime";

const MOON_VIOLET = "#8B5CF6";
const MOON_CYAN = "#06B6D4";

export default function PlaybackControls() {
  const {
    isPlaying,
    togglePlay,
    previousSong,
    nextSong,
    shuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeat,
    volume,
    setVolume,
    currentTime,
    duration,
    progress,
    seek,
    currentSong,
  } = usePlayer();

  const { isFavorite, toggleFavorite } = useLibrary();
  const isLiked = currentSong ? isFavorite(currentSong.id) : false;

  const safeProgress = Math.min(100, Math.max(0, progress));

  return (
    <section className="relative overflow-hidden rounded-[30px] border-white/[0.07] bg-[#070812]/75 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl">
      {/* MoonWave atmosphere */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] opacity-[0.07]"
        style={{ background: VIOLET_GRADIENT }}
      />

      <div className="relative z-10 px-5 py-5 sm:px-7 lg:px-8">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-xl"
              style={{
                borderColor: `${MOON_VIOLET}30`,
                background: `${MOON_VIOLET}0d`,
              }}
            >
              <Waves size={14} style={{ color: MOON_VIOLET }} />
            </div>

            <div>
              <p className="text-[8px] font-bold uppercase tracking-[0.32em] text-white/35">
                Playback
              </p>
              <p className="mt-0.5 text-[9px] text-white/20">
                MoonWave spatial control
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: isPlaying ? MOON_CYAN : "#3f3f46",
                boxShadow: isPlaying
                  ? `0 0 12px ${MOON_CYAN}`
                  : "none",
              }}
            />
            <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-white/25">
              {isPlaying ? "Live" : "Standby"}
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <div className="mb-2 flex items-center justify-between text-[9px] tabular-nums text-white/25">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          <div className="relative h-5">
            <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white/[0.08]" />

            <div
              className="pointer-events-none absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full"
              style={{
                width: `${safeProgress}%`,
                background: `linear-gradient(90deg, ${MOON_VIOLET}, ${MOON_CYAN})`,
                boxShadow: `0 0 14px ${MOON_CYAN}45`,
              }}
            />

            <input
              type="range"
              min={0}
              max={100}
              value={safeProgress}
              onChange={(e) =>
                seek((Number(e.target.value) / 100) * duration)
              }
              aria-label="Track progress"
              className="absolute inset-0 z-10 h-5 w-full cursor-pointer appearance-none bg-transparent accent-cyan-400"
            />

            <div
              className="pointer-events-none absolute top-1/2 z-[5] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${safeProgress}%`,
                backgroundColor: MOON_CYAN,
                boxShadow: `0 0 14px ${MOON_CYAN}`,
              }}
            />
          </div>
        </div>

        {/* Main transport */}
        <div className="relative mt-5 flex items-center justify-center">
          {/* Left controls */}
          <div className="absolute left-0 flex items-center gap-1.5 sm:gap-2">
            <TransportButton
              label="Shuffle"
              active={shuffle}
              activeColor={MOON_VIOLET}
              onClick={toggleShuffle}
            >
              <Shuffle size={15} />
            </TransportButton>

            <TransportButton label="Previous track" onClick={previousSong}>
              <SkipBack size={18} fill="currentColor" />
            </TransportButton>
          </div>

          {/* MoonWave Play Orb */}
          <motion.button
            whileHover={{ scale: 1.045 }}
            whileTap={{ scale: 0.95 }}
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="group relative flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#080a12] shadow-[0_15px_55px_rgba(0,0,0,0.65)] sm:h-[78px] sm:w-[78px]"
          >
            {/* orbit */}
            <motion.span
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
              className="pointer-events-none absolute inset-[-7px] rounded-full"
              style={{
                background: `conic-gradient(from 0deg, transparent, ${MOON_VIOLET}, ${MOON_CYAN}, transparent 65%, ${MOON_VIOLET}, transparent)`,
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
                mask:
                  "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))",
              }}
            />

            {/* halo */}
            <motion.span
              animate={{
                opacity: isPlaying ? [0.12, 0.28, 0.12] : 0.08,
                scale: isPlaying ? [1, 1.08, 1] : 1,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-[-12px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 blur-xl"
            />

            <span className="absolute inset-[6px] rounded-full border-white/[0.06] bg-gradient-to-br from-white/[0.07] to-transparent" />

            <span className="relative z-10 text-white">
              {isPlaying ? (
                <Pause size={25} fill="currentColor" />
              ) : (
                <Play size={25} fill="currentColor" className="translate-x-0.5" />
              )}
            </span>
          </motion.button>

          {/* Right controls */}
          <div className="absolute right-0 flex items-center gap-1.5 sm:gap-2">
            <TransportButton label="Next track" onClick={nextSong}>
              <SkipForward size={18} fill="currentColor" />
            </TransportButton>

            <TransportButton
              label="Repeat"
              active={repeatMode !== "off"}
              activeColor={MOON_CYAN}
              onClick={toggleRepeat}
            >
              {repeatMode === "one" ? (
                <Repeat1 size={15} />
              ) : (
                <Repeat2 size={15} />
              )}
            </TransportButton>
          </div>
        </div>

        {/* Lower rail */}
        <div className="mt-5 flex flex-col gap-3 border-white/[0.05] pt-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Favorite */}
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => currentSong && toggleFavorite(currentSong.id)}
            className="flex h-9 w-fit items-center gap-2 rounded-full border-white/[0.07] bg-white/[0.02] px-3.5 transition hover:border-violet-400/20 hover:bg-violet-500/[0.035]"
          >
            <Heart
              size={14}
              fill={isLiked ? "currentColor" : "none"}
              className={isLiked ? "text-violet-300" : "text-white/35"}
            />

            <span className="text-[10px] font-medium text-white/35">
              {isLiked ? "Favorite saved" : "Add to favorites"}
            </span>
          </motion.button>

          {/* Volume */}
          <div className="flex h-9 items-center gap-3 rounded-full border-white/[0.07] bg-white/[0.02] px-3.5">
            <Volume2 size={14} className="text-white/35" />

            <div className="relative w-28 sm:w-36">
              <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white/[0.09]" />

              <div
                className="pointer-events-none absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full"
                style={{
                  width: `${volume * 100}%`,
                  background: `linear-gradient(90deg, ${MOON_VIOLET}, ${MOON_CYAN})`,
                }}
              />

              <input
                type="range"
                min={0}
                max={100}
                value={volume * 100}
                onChange={(e) => setVolume(Number(e.target.value) / 100)}
                aria-label="Volume"
                className="relative z-10 h-4 w-full cursor-pointer appearance-none bg-transparent accent-cyan-400"
              />
            </div>

            <span className="w-8 text-right text-[9px] font-semibold tabular-nums text-white/25">
              {Math.round(volume * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* cinematic edge */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${MOON_VIOLET}70, ${MOON_CYAN}65, transparent)`,
        }}
      />
    </section>
  );
}

function TransportButton({
  children,
  onClick,
  label,
  active = false,
  activeColor = MOON_VIOLET,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  active?: boolean;
  activeColor?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full transition sm:h-11 sm:w-11"
      style={{
        borderColor: active
          ? `${activeColor}50`
          : "rgba(255,255,255,0.07)",
        backgroundColor: active
          ? `${activeColor}12`
          : "rgba(255,255,255,0.025)",
        color: active
          ? activeColor
          : "rgba(255,255,255,0.48)",
        boxShadow: active
          ? `0 0 24px ${activeColor}12`
          : "none",
      }}
    >
      {children}
    </motion.button>
  );
}

const VIOLET_GRADIENT = `linear-gradient(135deg, ${MOON_VIOLET}, ${MOON_CYAN})`;
