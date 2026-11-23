"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2 } from "lucide-react";

import LyricsLine, { type LyricsFontSize } from "./LyricsLine";

interface LyricLine {
  time: number;
  text: string;
}

interface LyricsScrollerProps {
  lyrics: LyricLine[];
  currentTime: number;
  color?: string;
  fontSize?: LyricsFontSize;
}

export default function LyricsScroller({
  lyrics,
  currentTime,
  color = "#8B5CF6",
  fontSize = "medium",
}: LyricsScrollerProps) {
  const activeIndex = useMemo(() => {
    if (!lyrics?.length) return -1;

    let index = 0;

    for (let i = 0; i < lyrics.length; i++) {
      if (currentTime >= lyrics[i].time) {
        index = i;
      } else {
        break;
      }
    }

    return index;
  }, [lyrics, currentTime]);

  const visibleLines = useMemo(() => {
    if (activeIndex < 0) return [];

    return lyrics
      .map((line, index) => ({ ...line, index }))
      .slice(
        Math.max(0, activeIndex - 2),
        Math.min(lyrics.length, activeIndex + 3)
      );
  }, [lyrics, activeIndex]);

  if (!lyrics?.length) {
    return (
      <div className="relative flex h-full items-center justify-center overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute h-40 w-40 rounded-full blur-[65px]"
          style={{ background: color }}
        />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <Music2
            size={32}
            strokeWidth={1.3}
            style={{ color, filter: `drop-shadow(0 0 12px ${color})` }}
          />
          <span className="text-xl font-medium text-white/75">
            Instrumental
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden px-6 py-8">
      {/* Ambient lyric glow */}
      <motion.div
        animate={{
          opacity: [0.08, 0.17, 0.08],
          scale: [0.95, 1.08, 0.95],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
        style={{ background: color }}
      />

      <div className="relative z-10 flex w-full max-w-[620px] flex-col items-center justify-center gap-4 sm:gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleLines.map((line) => {
            const active = line.index === activeIndex;
            const distance = Math.abs(line.index - activeIndex);
            const passed = line.index < activeIndex;

            return (
              <motion.div
                key={line.index}
                layout
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={{
                  opacity: active ? 1 : distance === 1 ? 0.96 : 0.82,
                  y: 0,
                  scale: active ? 1 : 0.97,
                  filter: active ? "blur(0px)" : "blur(0.3px)",
                }}
                exit={{ opacity: 0, y: -14, filter: "blur(5px)" }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex min-h-10 w-full items-center justify-center text-center"
              >
                <LyricsLine
                  text={line.text}
                  active={active}
                  passed={passed}
                  color={color}
                  fontSize={fontSize}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Side focus lights */}
      <div
        className="pointer-events-none absolute left-4 top-1/2 z-20 h-12 w-[2px] -translate-y-1/2 rounded-full"
        style={{
          background: `linear-gradient(transparent,${color},transparent)`,
          boxShadow: `0 0 14px ${color}`,
        }}
      />
      <div
        className="pointer-events-none absolute right-4 top-1/2 z-20 h-12 w-[2px] -translate-y-1/2 rounded-full"
        style={{
          background: `linear-gradient(transparent,${color},transparent)`,
          boxShadow: `0 0 14px ${color}`,
        }}
      />
    </div>
  );
}
