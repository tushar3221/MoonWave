
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic2, Sparkles, ChevronDown, ChevronUp } from "lucide-react";

import { songs } from "@/app/data/songs";

interface LyricsPreviewProps {
  title?: string;
}

const PREVIEW_LINES = 7;

export default function LyricsPreview({
  title = "Lyrics",
}: LyricsPreviewProps) {
  const [expanded, setExpanded] = useState(false);

  const currentSong = songs.find(
    (song) => song.id === "becalive"
  );

  const lyrics = currentSong?.lyrics ?? [];

  const visibleLyrics = expanded
    ? lyrics
    : lyrics.slice(0, PREVIEW_LINES);

  return (
    <section className="min-w-0">
      {/* Section heading */}
      <div className="mb-4">
        <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-violet-300/65">
          Words inside the music
        </p>

        <div className="mt-1.5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl">
              {title}
            </h2>

            <p className="mt-1 text-xs text-white/40 sm:text-sm">
              A glimpse into the BECALIVE story.
            </p>
          </div>

          <span className="mb-1 shrink-0 text-[10px] text-white/35">
            {lyrics.length} lines
          </span>
        </div>
      </div>

      {/* Lyrics card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4 }}
        className="relative max-w-4xl overflow-hidden rounded-[22px] border border-violet-400/15 bg-gradient-to-br from-[#130d20] via-[#0b0912] to-[#08080d] shadow-[0_15px_45px_rgba(0,0,0,.24)]"
      >
        {/* Soft ambient glow */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-violet-600/10 blur-[85px]" />

        {/* Card header */}
        <div className="relative flex items-center justify-between border-b border-white/[0.07] px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-400/15 bg-rose-500/10">
              <Mic2 size={17} className="text-rose-400" />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-white">
                {currentSong?.title ?? "BECALIVE"}
              </h3>

              <p className="mt-0.5 text-[11px] text-white/40">
                {currentSong?.artist ?? "Moon Gupta"}
              </p>
            </div>
          </div>

          <span className="rounded-full border border-violet-300/15 bg-violet-500/[0.08] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-violet-200/70">
            Lyrics
          </span>
        </div>

        {/* Lyrics content */}
        <div className="relative px-5 py-5 sm:px-7 sm:py-6">
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {visibleLyrics.map((line, index) => (
                <motion.p
                  key={`${line.time}-${index}`}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`text-[15px] leading-7 sm:text-base ${
                    index === 0
                      ? "font-semibold text-white"
                      : "font-medium text-white/60"
                  }`}
                >
                  {line.text}
                </motion.p>
              ))}
            </AnimatePresence>
          </div>

          {!expanded && lyrics.length > PREVIEW_LINES && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b0912] to-transparent" />
          )}
        </div>

        {/* Expand control */}
        {lyrics.length > PREVIEW_LINES && (
          <div className="relative border-t border-white/[0.07] px-5 py-3 sm:px-7">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="flex items-center gap-2 text-xs font-semibold text-violet-300 transition hover:text-white"
            >
              {expanded ? (
                <>
                  Show Less
                  <ChevronUp size={15} />
                </>
              ) : (
                <>
                  View Full Lyrics
                  <ChevronDown size={15} />
                </>
              )}
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center gap-2 border-t border-white/[0.05] px-5 py-3 text-[10px] text-white/35 sm:px-7">
          <Sparkles size={13} className="text-violet-300/70" />
          The BECALIVE experience · MoonWave
        </div>
      </motion.div>
    </section>
  );
}
