"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Cast,
  Disc3,
  Info,
  ListMusic,
  Pencil,
  Radio,
  Sparkles,
  X,
  MoreHorizontal,
  Maximize2,
} from "lucide-react";

import type { Song } from "@/app/types/song";

import AlbumArtwork from "./expanded/AlbumArtwork";
import PlayerBackground from "./expanded/PlayerBackground";
import Controls from "./Controls";
import Progress from "./Progress";
import LyricsPanel from "./expanded/LyricsPanel";
import QueuePanel from "./expanded/QueuePanel";
import FavoriteButton from "./FavoriteButton";
import Volume from "./Volume";

interface ExpandedPlayerProps {
  open: boolean;
  song: Song;
  isPlaying: boolean;
  togglePlay: () => void;
  nextSong: () => void;
  previousSong: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  onClose: () => void;
}

type PlayerTab = "lyrics" | "queue" | "album" | "about";

const tabs: { id: PlayerTab; label: string; icon: typeof Pencil }[] = [
  { id: "lyrics", label: "Lyrics", icon: Pencil },
  { id: "queue", label: "Queue", icon: ListMusic },
  { id: "album", label: "Album", icon: Disc3 },
  { id: "about", label: "About", icon: Info },
];

export default function ExpandedPlayer({
  open,
  song,
  isPlaying,
  onClose,
}: ExpandedPlayerProps) {
  const [activeTab, setActiveTab] = useState<PlayerTab>("lyrics");

  const primary = song.theme?.primary ?? "#c026d3";
  const secondary = song.theme?.secondary ?? "#7c3aed";

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen could not be changed:", error);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] isolate overflow-y-auto overflow-x-hidden bg-[#03010a] text-white"
        >
          <PlayerBackground primary={primary} secondary={secondary} />

          {/* Top atmosphere */}
          <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(8,2,20,.12),transparent_50%,rgba(8,2,20,.18))]" />

          {/* Header */}
          <header className="relative z-30 flex min-h-[76px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-fuchsia-300/30 bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-[0_0_28px_rgba(192,38,211,.4)]"
              >
                <Sparkles size={22} />
              </div>
              <div>
                <div className="text-lg font-black tracking-tight">MoonWave</div>
                <div className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.38em] text-white/45">
                  Beyond Sound
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="hidden items-center gap-2 rounded-full border border-fuchsia-400/70 bg-fuchsia-500/15 px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-[0_0_22px_rgba(217,70,239,.28)] sm:flex"
                title="Spatial audio"
              >
                <Radio size={16} />
                Spatial
              </button>

              {[Cast, Bell, MoreHorizontal].map((Icon, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={["Cast", "Notifications", "More options"][index]}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/25 text-white/75 backdrop-blur-xl transition hover:border-fuchsia-300/40 hover:bg-fuchsia-500/10 hover:text-white"
                >
                  <Icon size={18} />
                </button>
              ))}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close expanded player"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/25 text-white/80 transition hover:border-fuchsia-300/50 hover:bg-fuchsia-500/15"
              >
                <X size={20} />
              </button>
            </div>
          </header>

          {/* Main stage */}
          <main className="expanded-player-stage relative z-10 mx-auto grid min-h-0 h-[calc(100dvh-174px)] w-full max-w-[1800px] grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-5 px-5 pb-[132px] pt-1 sm:px-8 lg:gap-7 lg:px-12 xl:gap-10">
            {/* Artwork and vinyl */}
            <section className="relative flex min-w-0 flex-col items-center justify-center py-0">
              <div className="relative flex w-full max-w-[720px] items-center justify-center">
                {/* Vinyl record */}
                <motion.div
                  animate={{ rotate: isPlaying ? 360 : 0 }}
                  transition={{
                    duration: 18,
                    repeat: isPlaying ? Infinity : 0,
                    ease: "linear",
                  }}
                  className="absolute left-[50%] top-1/2 aspect-square w-[min(55vw,560px)] -translate-y-1/2 rounded-full border border-fuchsia-300/50 bg-[repeating-radial-gradient(circle,#08030d_0px,#17101e_3px,#05030a_7px,#100a18_11px)] shadow-[0_0_45px_rgba(217,70,239,.65),0_0_75px_rgba(124,58,237,.32),inset_0_0_45px_rgba(0,0,0,.95)]"
                >
                  <div className="absolute inset-[37%] rounded-full border border-fuchsia-300/30 bg-[radial-gradient(circle,#f0abfc,#7e22ce_45%,#17051f_75%)] shadow-[0_0_22px_rgba(217,70,239,.45)]" />
                  <div className="absolute inset-[49%] rounded-full bg-black" />
                </motion.div>

                {/* Artwork glow */}
                <div
                  className="pointer-events-none absolute left-[4%] top-1/2 aspect-square w-[min(65vw,520px)] -translate-y-1/2 rounded-[34px] blur-[55px]"
                  style={{ background: primary, opacity: 0.35 }}
                />

                <div className="relative z-10 w-[min(66vw,500px)] max-w-full">
                  <div
                    className="absolute -inset-[5px] rounded-[30px] opacity-90 blur-[1px]"
                    style={{
                      background: `linear-gradient(135deg,#8b5cf6,${primary},#f0abfc,#2563eb)`,
                    }}
                  />
                  <div className="relative rounded-[27px] border border-white/30 bg-black p-[3px] shadow-[0_25px_90px_rgba(0,0,0,.6)]">
                    <AlbumArtwork
                      image={song.image}
                      title={song.title}
                      isPlaying={isPlaying}
                      primaryColor={primary}
                    />
                  </div>
                </div>
              </div>


            </section>

            {/* Glass information panel */}
            <section className="relative flex h-[min(56vh,530px)] min-h-[420px] min-w-0 flex-col overflow-hidden rounded-[32px] border border-fuchsia-300/50 bg-[#10091f]/55 shadow-[0_0_35px_rgba(217,70,239,.20),0_0_85px_rgba(124,58,237,.13),inset_0_1px_0_rgba(255,255,255,.18)] backdrop-blur-2xl">
              <div className="pointer-events-none absolute inset-0 rounded-[30px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,85,247,.2),transparent_65%)]" />

              {/* Tabs */}
              <div className="relative z-10 shrink-0 border-b border-white/[0.07] p-3 sm:p-4">
                <div className="grid grid-cols-4 gap-1 rounded-full border border-fuchsia-300/15 bg-black/25 p-1">
                  {tabs.map(({ id, label, icon: Icon }) => {
                    const selected = activeTab === id;

                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveTab(id)}
                        aria-pressed={selected}
                        className={`flex min-w-0 items-center justify-center gap-1.5 rounded-full px-2 py-3 text-[10px] font-bold transition-all sm:gap-2 sm:px-3 sm:text-sm ${
                          selected
                            ? "bg-gradient-to-r from-fuchsia-600 via-violet-600 to-purple-500 text-white shadow-[0_0_24px_rgba(192,38,211,.5)]"
                            : "text-white/65 hover:bg-white/[0.06] hover:text-white"
                        }`}
                      >
                        <Icon size={15} />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab content */}
              <div className="relative z-10 min-h-0 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="h-full min-h-0"
                  >
                    {activeTab === "lyrics" && <LyricsPanel />}
                    {activeTab === "queue" && <QueuePanel />}

                    {activeTab === "album" && (
                      <div className="flex h-full flex-col items-center justify-center overflow-y-auto px-6 py-8 text-center">
                        <div className="relative mb-6 h-36 w-36 overflow-hidden rounded-2xl border border-white/20 shadow-[0_0_35px_rgba(192,38,211,.25)]">
                          <img
                            src={song.image}
                            alt={song.album}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-fuchsia-200/60">
                          Album
                        </p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight">
                          {song.album}
                        </h2>
                        <p className="mt-2 text-sm text-white/60">{song.artist}</p>
                        <div className="mt-7 grid w-full max-w-sm grid-cols-2 gap-3">
                          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                            <p className="text-[9px] uppercase tracking-widest text-white/40">Release year</p>
                            <p className="mt-2 text-xl font-bold">{song.year}</p>
                          </div>
                          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                            <p className="text-[9px] uppercase tracking-widest text-white/40">Genre</p>
                            <p className="mt-2 text-xl font-bold">{song.genre}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "about" && (
                      <div className="h-full overflow-y-auto px-6 py-7 sm:px-9">
                        <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-fuchsia-200/60">
                          Track information
                        </p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight">
                          About this track
                        </h2>
                        <p className="mt-3 text-sm text-white/55">
                          Discover the details behind this listening experience.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-3">
                          {[
                            ["Artist", song.artist],
                            ["Album", song.album],
                            ["Genre", song.genre],
                            ["Release year", String(song.year)],
                            ["Mood", song.theme.mood || "Not specified"],
                            ["Energy", song.theme.energy || "Not specified"],
                            ["Atmosphere", song.theme.atmosphere || "Not specified"],
                            ["Explicit", song.explicit ? "Yes" : "No"],
                          ].map(([label, value]) => (
                            <div key={label} className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">
                                {label}
                              </p>
                              <p className="mt-2 truncate text-sm font-semibold text-white/90">
                                {value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>
          </main>

          {/* Integrated neon playback bar */}
          <footer className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[1800px] sm:inset-x-6">
            <div className="relative rounded-full border border-fuchsia-200/90 bg-[#090511]/90 px-5 py-3.5 shadow-[0_0_22px_rgba(217,70,239,.45),0_0_65px_rgba(124,58,237,.25),inset_0_0_20px_rgba(168,85,247,.12)] backdrop-blur-3xl sm:px-7">
              <div className="pointer-events-none absolute inset-x-[8%] top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-200 to-transparent shadow-[0_0_12px_#e879f9]" />

              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[minmax(180px,.8fr)_minmax(300px,1.4fr)_minmax(130px,.7fr)] lg:gap-6">
                {/* Track identity */}
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/20 shadow-[0_0_16px_rgba(217,70,239,.2)] sm:h-14 sm:w-14">
                    <img src={song.image} alt={song.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-black text-white sm:text-sm">{song.title}</p>
                    <p className="mt-1 truncate text-[10px] text-white/65 sm:text-xs">{song.artist}</p>
                    <p className="mt-1 truncate text-[8px] font-bold uppercase tracking-[0.2em] text-fuchsia-300">{song.album}</p>
                  </div>
                  <div className="hidden sm:block">
                    <FavoriteButton />
                  </div>
                </div>

                {/* Playback controls and timeline */}
                <div className="hidden min-w-0 flex-col items-center gap-1 lg:flex">
                  <Controls />
                  <div className="w-full">
                    <Progress />
                  </div>
                </div>

                {/* Volume and compact controls */}
                <div className="flex items-center justify-end gap-2">
                  <div className="hidden xl:flex items-center gap-4">
                    <Volume />
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label="Toggle fullscreen"
                      title="Toggle fullscreen"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-fuchsia-300/60 hover:bg-fuchsia-500/10 hover:text-white"
                    >
                      <Maximize2 size={18} />
                    </button>
                  </div>
                  <div className="hidden sm:block lg:hidden">
                    <FavoriteButton />
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close expanded player"
                    title="Close expanded player"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/65 transition hover:border-fuchsia-300/40 hover:text-white"
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>
              </div>

              {/* Compact controls on smaller screens */}
              <div className="mt-2 flex flex-col gap-2 lg:hidden">
                <Controls />
                <Progress />
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
