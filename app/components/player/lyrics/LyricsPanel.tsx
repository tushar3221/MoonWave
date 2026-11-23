"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Expand,
  MoreHorizontal,
  Mic2,
  Radio,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import LyricsScroller from "./LyricsScroller";

const MOON_VIOLET = "#8B5CF6";
const MOON_CYAN = "#06B6D4";

export default function LyricsPanel() {
  const { currentSong, currentTime } = usePlayer();

  const [isFullscreen, setIsFullscreen] = React.useState(false);

  if (!currentSong) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={[
        "relative overflow-hidden border border-white/[0.10]",
        "bg-[#080912]/88 shadow-[0_24px_80px_rgba(0,0,0,0.48)]",
        "backdrop-blur-2xl",
        isFullscreen
          ? "fixed inset-0 z-[999] h-screen w-screen rounded-none"
          : "w-full rounded-[26px]",
      ].join(" ")}
    >
      {/* MoonWave glass atmosphere */}
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-52 w-52 rounded-full blur-[90px] opacity-[0.13]"
        style={{ background: MOON_VIOLET }}
      />

      <div
        className="pointer-events-none absolute -bottom-24 -left-20 h-48 w-48 rounded-full blur-[90px] opacity-[0.08]"
        style={{ background: MOON_CYAN }}
      />

      {/* Header */}
      <div className="relative z-20 flex h-[68px] items-center justify-between border-b border-white/[0.07] px-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
            style={{
              borderColor: `${MOON_VIOLET}55`,
              background: `${MOON_VIOLET}12`,
              boxShadow: `0 0 22px ${MOON_VIOLET}15`,
            }}
          >
            <Mic2 size={16} style={{ color: MOON_VIOLET }} />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-semibold tracking-tight text-white">
                Lyrics
              </h2>

              <span
                className="flex items-center gap-1 rounded-full border px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.15em]"
                style={{
                  borderColor: `${MOON_CYAN}40`,
                  color: MOON_CYAN,
                  background: `${MOON_CYAN}0d`,
                }}
              >
                <Radio size={8} />
                Live
              </span>
            </div>

            <p className="mt-0.5 text-[8px] font-medium uppercase tracking-[0.18em] text-white/30">
              Follow the song
            </p>
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            aria-label="More lyrics options"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/30 transition hover:bg-white/[0.06] hover:text-white/80"
          >
            <MoreHorizontal size={16} />
          </button>

          <button
            type="button"
            aria-label="Expand lyrics"
            onClick={() => setIsFullscreen((value) => !value)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/30 transition hover:bg-white/[0.06] hover:text-white/80"
          >
            <Expand size={15} />
          </button>
        </div>
      </div>

      {/* Song context */}
      <div className="relative z-20 flex h-[48px] items-center justify-between border-b border-white/[0.05] px-4 sm:px-5">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-white/70">
            {currentSong.title}
          </p>

          <p className="truncate text-[9px] text-white/30">
            {currentSong.artist}
          </p>
        </div>

        <span className="ml-3 shrink-0 text-[9px] tabular-nums text-white/25">
          {formatTime(currentTime)}
        </span>
      </div>

      {/* Lyrics stage */}
      <div
        className={
          isFullscreen
            ? "h-[calc(100vh-116px)]"
            : "h-[390px] sm:h-[410px]"
        }
      >
        <LyricsScroller
          lyrics={currentSong.lyrics}
          currentTime={currentTime}
          color={MOON_VIOLET}
          fontSize={isFullscreen ? "large" : "small"}
        />
      </div>

      {/* Footer */}
      <div className="relative z-20 flex h-[42px] items-center justify-between border-t border-white/[0.06] px-4 sm:px-5">
        <span className="text-[7px] font-bold uppercase tracking-[0.25em] text-white/25">
          MoonWave Lyrics
        </span>

        <div className="flex items-center gap-1.5">
          <div className="flex h-4 items-center gap-[2px]">
            {[0, 1, 2, 3, 4, 5, 6].map((bar) => (
              <motion.span
                key={bar}
                animate={{
                  height: [3, 5 + ((bar * 2) % 5), 3],
                }}
                transition={{
                  duration: 0.9 + bar * 0.06,
                  repeat: Infinity,
                  delay: bar * 0.08,
                  ease: "easeInOut",
                }}
                className="w-[2px] rounded-full"
                style={{ background: MOON_VIOLET }}
              />
            ))}
          </div>

          <span
            className="text-[7px] font-bold uppercase tracking-[0.2em]"
            style={{ color: `${MOON_CYAN}aa` }}
          >
            Spatial
          </span>
        </div>
      </div>

      {/* Cinematic edge */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${MOON_VIOLET}80, ${MOON_CYAN}70, transparent)`,
        }}
      />
    </motion.section>
  );
}

function formatTime(seconds: number) {
  const safeSeconds = Math.max(0, Math.floor(seconds || 0));
  const minutes = Math.floor(safeSeconds / 60);
  const remaining = safeSeconds % 60;

  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}
