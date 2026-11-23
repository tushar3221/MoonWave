"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Command,
  CornerDownLeft,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { songs } from "@/app/data/songs";
import CommandItem from "./CommandItem";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const VIOLET = "#8B5CF6";
const CYAN = "#06B6D4";

export default function CommandPalette({
  open,
  onClose,
}: CommandPaletteProps) {
  const { playSong } = usePlayer();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return songs;

    return songs.filter(
      (song) =>
        song.title.toLowerCase().includes(q) ||
        song.artist.toLowerCase().includes(q) ||
        song.album.toLowerCase().includes(q)
    );
  }, [query]);

  const closePalette = () => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  };

  const handlePlaySong = (index: number) => {
    const song = results[index];

    if (!song) return;

    playSong(song);
    closePalette();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Deep-space backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closePalette}
            className="
              fixed inset-0 z-[200]
              overflow-hidden
              bg-black/75
              backdrop-blur-xl
            "
          >
            <div className="pointer-events-none absolute inset-0">
              <div
                className="
                  absolute
                  left-1/2
                  top-0
                  h-[520px]
                  w-[520px]
                  -translate-x-1/2
                  rounded-full
                  blur-[160px]
                "
                style={{
                  background: VIOLET,
                  opacity: 0.08,
                }}
              />

              <div
                className="
                  absolute
                  bottom-[-120px]
                  right-[12%]
                  h-[360px]
                  w-[360px]
                  rounded-full
                  blur-[150px]
                "
                style={{
                  background: CYAN,
                  opacity: 0.055,
                }}
              />

              <div className="absolute left-[14%] top-[26%] h-1 w-1 rounded-full bg-white/20" />
              <div className="absolute right-[20%] top-[31%] h-1 w-1 rounded-full bg-violet-300/25" />
              <div className="absolute left-[27%] bottom-[24%] h-0.5 w-0.5 rounded-full bg-cyan-300/30" />
            </div>
          </motion.div>

          {/* Command Center */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.965,
              y: -24,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.965,
              y: -24,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            className="
              fixed
              left-1/2
              top-16
              z-[201]
              w-[calc(100%-2rem)]
              max-w-[820px]
              -translate-x-1/2
              overflow-hidden
              rounded-[28px]
              border
              border-white/[0.10]
              bg-[#080910]/95
              shadow-[0_35px_140px_rgba(0,0,0,0.68)]
              backdrop-blur-3xl
              sm:top-20
              sm:w-[calc(100%-3rem)]
            "
          >
            {/* Cinematic top edge */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${VIOLET}90, ${CYAN}75, transparent)`,
              }}
            />

            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-4 pt-5 sm:px-6">
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-xl
                    border
                  "
                  style={{
                    borderColor: `${VIOLET}40`,
                    background: `${VIOLET}0d`,
                    boxShadow: `0 0 28px ${VIOLET}12`,
                  }}
                >
                  <Command
                    size={16}
                    style={{ color: VIOLET }}
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[15px] font-semibold tracking-tight text-white">
                      MoonWave Command Center
                    </h2>

                    <span
                      className="
                        hidden
                        rounded-full
                        border
                        px-2
                        py-0.5
                        text-[7px]
                        font-bold
                        uppercase
                        tracking-[0.18em]
                        sm:block
                      "
                      style={{
                        borderColor: `${VIOLET}35`,
                        background: `${VIOLET}0b`,
                        color: `${VIOLET}cc`,
                      }}
                    >
                      Control
                    </span>
                  </div>

                  <p className="mt-0.5 text-[9px] text-white/30">
                    Control your listening universe
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command center"
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-white/[0.06]
                  bg-white/[0.025]
                  text-white/35
                  transition
                  hover:bg-white/[0.07]
                  hover:text-white
                "
              >
                <X size={16} />
              </button>
            </div>

            {/* Command input */}
            <div className="px-4 pb-4 sm:px-5">
              <div
                className="
                  group
                  flex
                  h-[60px]
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  bg-white/[0.035]
                  px-4
                  transition
                "
                style={{
                  borderColor: query
                    ? `${CYAN}35`
                    : "rgba(255,255,255,0.08)",
                  boxShadow: query
                    ? `0 0 38px ${CYAN}08`
                    : "none",
                }}
              >
                <Search
                  size={18}
                  className="shrink-0 text-white/35"
                />

                <input
                  autoFocus
                  value={query}
                  placeholder="Search or command MoonWave..."
                  aria-label="Command MoonWave"
                  className="
                    min-w-0
                    flex-1
                    bg-transparent
                    text-[14px]
                    font-medium
                    text-white
                    outline-none
                    placeholder:text-white/25
                  "
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={(event) => {
                    switch (event.key) {
                      case "ArrowDown":
                        event.preventDefault();
                        setSelectedIndex((prev) =>
                          Math.min(
                            prev + 1,
                            Math.max(results.length - 1, 0)
                          )
                        );
                        break;

                      case "ArrowUp":
                        event.preventDefault();
                        setSelectedIndex((prev) =>
                          Math.max(prev - 1, 0)
                        );
                        break;

                      case "Enter":
                        event.preventDefault();
                        handlePlaySong(selectedIndex);
                        break;

                      case "Escape":
                        event.preventDefault();
                        closePalette();
                        break;
                    }
                  }}
                />

                <div className="hidden items-center gap-1.5 sm:flex">
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.035] px-1.5 py-1 text-[8px] font-semibold text-white/25">
                    ⌘
                  </span>

                  <span className="rounded-md border border-white/[0.08] bg-white/[0.035] px-1.5 py-1 text-[8px] font-semibold text-white/25">
                    K
                  </span>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between border-y border-white/[0.05] px-5 py-2.5 sm:px-6">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    background: query ? CYAN : VIOLET,
                    boxShadow: `0 0 9px ${
                      query ? CYAN : VIOLET
                    }`,
                  }}
                />

                <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-white/25">
                  {query
                    ? `${results.length} ${
                        results.length === 1
                          ? "command result"
                          : "command results"
                      }`
                    : "MoonWave control"}
                </span>
              </div>

              <div className="hidden items-center gap-2 text-[8px] text-white/20 sm:flex">
                <Sparkles size={10} />
                <span>Navigate • Select • Play</span>
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[52vh] overflow-y-auto p-3 scrollbar-none sm:max-h-[440px] sm:p-4">
              {results.length ? (
                <div className="space-y-1.5">
                  {results.map((song, index) => (
                    <CommandItem
                      key={song.id}
                      song={song}
                      active={selectedIndex === index}
                      onClick={() => handlePlaySong(index)}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
                  <div
                    className="
                      mb-4
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      border
                    "
                    style={{
                      borderColor: `${VIOLET}30`,
                      background: `${VIOLET}0a`,
                      boxShadow: `0 0 35px ${VIOLET}0d`,
                    }}
                  >
                    <Search
                      size={18}
                      style={{ color: VIOLET }}
                    />
                  </div>

                  <p className="text-sm font-semibold text-white/70">
                    No command result
                  </p>

                  <p className="mt-1 max-w-sm text-[11px] leading-5 text-white/25">
                    Try a song title, artist, or album from
                    the MoonWave catalog.
                  </p>
                </div>
              )}
            </div>

            {/* Command footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.05] px-5 py-3 sm:px-6">
              <div className="flex items-center gap-3 text-[8px] uppercase tracking-[0.16em] text-white/20">
                <span className="flex items-center gap-1.5">
                  <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-1.5 py-1">
                    ↑↓
                  </span>
                  Navigate
                </span>

                <span className="flex items-center gap-1.5">
                  <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-1.5 py-1">
                    <CornerDownLeft size={8} />
                  </span>
                  Play
                </span>
              </div>

              <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-white/15">
                MoonWave Control System
              </span>
            </div>

            {/* Cinematic bottom edge */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${VIOLET}65, ${CYAN}55, transparent)`,
              }}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
