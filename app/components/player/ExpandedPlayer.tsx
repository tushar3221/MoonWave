"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Box,
  CheckCircle2,
  Compass,
  Disc3,
  Download,
  Heart,
  Info,
  Library,
  Maximize2,
  MoreHorizontal,
  Music2,
  Pause,
  Play,
  Radio,
  Repeat,
  Search,
  Settings,
  Share2,
  Shuffle,
  SkipBack,
  SkipForward,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  Waves,
  X,
} from "lucide-react";
import type { Song } from "@/app/types/song";
import { getActiveLyricIndex } from "@/lib/lyrics/sync";
import { useSongLyrics } from "@/app/hooks/useSongLyrics";
import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";
import { useSearchContext } from "@/app/components/search/SearchProvider";
import BecaliveExperienceSelector from "./BecaliveExperienceSelector";

export interface ExpandedPlayerProps {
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

type PanelTab = "lyrics" | "visualizer" | "about";

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function ExpandedPlayer({
  open,
  song,
  isPlaying,
  togglePlay,
  nextSong,
  previousSong,
  currentTime,
  duration,
  onSeek,
  onClose,
}: ExpandedPlayerProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>("lyrics");
  const [shareCopied, setShareCopied] = useState(false);
  const [showMoreNote, setShowMoreNote] = useState(false);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const activeLyricRef = useRef<HTMLButtonElement | null>(null);

  const {
    shuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeat,
    volume,
    setVolume,
    spatialOrbit,
    toggleSpatialOrbit,
    becaliveExperience,
  } = usePlayer();

  const { isFavorite, toggleFavorite, isDownloaded, toggleDownload } = useLibrary();
  const { openSearch } = useSearchContext();

  const songId = song?.id || "becalive";

  const songLyrics = useSongLyrics(
    song?.id,
    song?.lyrics ?? []
  );
  const liked = isFavorite(songId);
  const downloaded = isDownloaded(songId);

  const safeDuration = duration > 0 ? duration : song?.duration || 288;
  const clampedTime = Math.min(Math.max(currentTime || 0, 0), safeDuration);

  const activeLyricIdx = useMemo(
    () => getActiveLyricIndex(songLyrics, clampedTime),
    [songLyrics, clampedTime]
  );

  useEffect(() => {
    if (!open || activeTab !== "lyrics" || activeLyricIdx < 0) return;

    const container = lyricsContainerRef.current;
    const activeLine = activeLyricRef.current;
    if (!container || !activeLine) return;

    const containerRect = container.getBoundingClientRect();
    const lineRect = activeLine.getBoundingClientRect();

    const targetTop =
      container.scrollTop +
      lineRect.top -
      containerRect.top -
      container.clientHeight / 2 +
      lineRect.height / 2;

    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    });
  }, [open, activeTab, activeLyricIdx]);

  const pct = useMemo(
    () => Math.min(100, Math.max(0, (clampedTime / safeDuration) * 100)),
    [clampedTime, safeDuration]
  );

  const handleShare = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 1800);
    } catch {
      setShareCopied(false);
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen permission rejections in sandboxed frames
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 1.01 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.005 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[100] isolate flex min-h-screen w-screen flex-col justify-between overflow-y-auto overflow-x-hidden bg-[#03010c] text-white"
        >
          {/* Full-Bleed Cosmic Backdrop Blended Calmly Into Every Edge */}
          <div className="pointer-events-none fixed inset-0 z-0">
            <img
              src="/moonwave/assets/expanded-cosmic-stage.png"
              alt=""
              className="h-full w-full object-cover object-center opacity-90 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(124,58,237,0.16),rgba(5,3,18,0.45)_58%,rgba(2,1,10,0.88)_100%)]" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#03010c]/75 via-[#040214]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#02010a]/90 via-[#040216]/45 to-transparent" />
            <div className="absolute inset-y-0 left-0 w-72 bg-gradient-to-r from-[#040214]/55 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-80 bg-gradient-to-l from-[#040214]/55 to-transparent" />
          </div>

          {/* Frameless Top Navigation Row */}
          <header className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-6 pt-5 sm:px-10">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/15 shadow-[0_0_28px_rgba(139,92,246,0.45)] backdrop-blur-md">
                <Sparkles size={18} className="text-cyan-200" />
              </span>
              <div className="leading-none">
                <div className="text-base font-black tracking-tight text-white">
                  MoonWave
                </div>
                <div className="mt-1 text-[8px] font-bold uppercase tracking-[0.28em] text-cyan-200/75">
                  MUSIC BEYOND MUSIC
                </div>
              </div>
            </div>

            <nav
              aria-label="Expanded Player Navigation"
              className="hidden items-center gap-1.5 rounded-full bg-white/[0.04] p-1 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:flex"
            >
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED]/90 to-[#4F46E5]/90 px-4 py-1.5 text-xs font-bold text-white shadow-[0_0_22px_rgba(124,58,237,0.5)]"
              >
                <Waves size={13} />
                <span>Player</span>
              </button>
              <Link
                href="/library"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-violet-100/80 transition hover:bg-white/[0.07] hover:text-white"
              >
                <Library size={13} />
                <span>Library</span>
              </Link>
              <Link
                href="/becalive"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-violet-100/80 transition hover:bg-white/[0.07] hover:text-white"
              >
                <Radio size={13} />
                <span>Radio</span>
              </Link>
              <Link
                href="/explore"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-violet-100/80 transition hover:bg-white/[0.07] hover:text-white"
              >
                <Compass size={13} />
                <span>Explore</span>
              </Link>
              <Link
                href="/about"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-violet-100/80 transition hover:bg-white/[0.07] hover:text-white"
              >
                <Settings size={13} />
                <span>Settings</span>
              </Link>
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search"
                className="hidden h-9 w-44 items-center gap-2 rounded-full bg-white/[0.05] px-3.5 text-xs text-violet-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.28)] backdrop-blur-xl transition hover:bg-white/[0.09] hover:text-white sm:flex"
              >
                <Search size={14} className="text-violet-200/70" />
                <span>Search anything...</span>
              </button>

              <button
                type="button"
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] text-violet-100/85 backdrop-blur-xl transition hover:bg-white/[0.1] hover:text-white"
              >
                <Bell size={15} />
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                  3
                </span>
              </button>

              <Link
                href="/about"
                onClick={onClose}
                aria-label="Profile"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] text-violet-100/85 backdrop-blur-xl transition hover:bg-white/[0.1] hover:text-white"
              >
                <User size={15} />
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close expanded player"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-violet-100 backdrop-blur-xl transition hover:bg-white/[0.12] hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
          </header>

          {/* Open Full-Page Cosmic Stage */}
          <main className="relative z-10 mx-auto grid w-full max-w-[1520px] flex-1 grid-cols-1 items-center gap-10 px-6 py-6 sm:px-10 lg:grid-cols-[340px_1fr_390px] lg:gap-12">
            {/* Left Track & Action Flow (Unboxed) */}
            <div className="flex flex-col items-start">
              <button
                type="button"
                onClick={onClose}
                className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white/90 shadow-[0_6px_24px_rgba(0,0,0,0.3)] backdrop-blur-xl transition hover:bg-white/[0.1] hover:text-white"
              >
                <ArrowLeft size={14} />
                <span>Back to Home</span>
              </button>

              {/* Softly Blended Orbital Disc */}
              <div className="relative mb-6 flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600/25 via-transparent to-cyan-400/25 blur-md" />
                <div className="absolute inset-1 rounded-full shadow-[0_0_60px_rgba(139,92,246,0.55),0_0_95px_rgba(6,182,212,0.28)]" />
                <div className="h-36 w-36 overflow-hidden rounded-full shadow-[0_0_45px_rgba(124,58,237,0.45)] sm:h-40 sm:w-40">
                  <img
                    src={song?.image || "/covers/becalive.jpg"}
                    alt={song?.title || "BECALIVE"}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/15 px-3.5 py-1 text-[11px] font-semibold text-violet-100 backdrop-blur-md">
                <Waves size={12} className="text-cyan-300" />
                <span>{song?.title || "BECALIVE"} • {song?.id === "becalive" ? becaliveExperience.label : "MoonWave"}</span>
              </div>

              {song?.id === "becalive" && (
                <div className="mt-5 w-full max-w-[420px]">
                  <BecaliveExperienceSelector variant="compact" />
                </div>
              )}

              <h1 className="mt-3 text-4xl font-black uppercase tracking-[0.14em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-5xl">
                {song?.title || "BECALIVE"}
              </h1>

              <div className="mt-2 flex items-center gap-1.5 text-base font-bold text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                <span>{song?.artist || "Moon Gupta"}</span>
                <CheckCircle2 size={16} className="fill-sky-400 text-[#050412]" />
              </div>

              <p className="mt-1 text-sm italic text-violet-100/80 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                — A message for the world —
              </p>

              {/* Soft Glass Action Buttons */}
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleFavorite(songId)}
                  aria-label={liked ? "Unlike" : "Like"}
                  className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-xl transition ${
                    liked
                      ? "bg-rose-500/30 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.35)]"
                      : "bg-white/[0.06] text-white/85 hover:bg-white/[0.12] hover:text-white"
                  }`}
                >
                  <Heart size={16} className={liked ? "fill-current" : ""} />
                </button>

                <button
                  type="button"
                  onClick={() => toggleDownload(songId)}
                  aria-label={downloaded ? "Remove download" : "Download"}
                  className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-xl transition ${
                    downloaded
                      ? "bg-cyan-400/25 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                      : "bg-white/[0.06] text-white/85 hover:bg-white/[0.12] hover:text-white"
                  }`}
                >
                  <Download size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => void handleShare()}
                  aria-label="Share"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-white/85 backdrop-blur-xl transition hover:bg-white/[0.12] hover:text-white"
                >
                  <Share2 size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setShowMoreNote((prev) => !prev)}
                  aria-label="More options"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-white/85 backdrop-blur-xl transition hover:bg-white/[0.12] hover:text-white"
                >
                  <MoreHorizontal size={16} />
                </button>
              </div>

              {(shareCopied || showMoreNote) && (
                <div className="mt-2.5 rounded-2xl bg-[#0b0726]/70 px-3.5 py-1.5 text-xs text-cyan-100 backdrop-blur-xl">
                  {shareCopied
                    ? "Link copied to clipboard."
                    : `${song?.album || "BECALIVE"} · ${song?.genre || "Cosmic"}`}
                </div>
              )}
            </div>

            {/* Open Cosmic Planet & Astronaut Horizon */}
            <div className="hidden min-h-[280px] lg:block" />

            {/* Calmly Blended Right Lyrics / Visualizer / About Flow */}
            <aside
              aria-label="Lyrics and Experience Flow"
              className="relative overflow-hidden rounded-[36px] bg-gradient-to-b from-[#150c3d]/42 via-[#090520]/32 to-transparent px-6 py-7 shadow-[0_24px_70px_rgba(0,0,0,0.42)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("lyrics")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      activeTab === "lyrics"
                        ? "bg-gradient-to-r from-[#7C3AED]/90 to-[#4F46E5]/90 text-white shadow-[0_0_20px_rgba(124,58,237,0.45)]"
                        : "bg-white/[0.05] text-violet-100/75 hover:bg-white/[0.09] hover:text-white"
                    }`}
                  >
                    <Music2 size={13} />
                    <span>Lyrics</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("visualizer")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeTab === "visualizer"
                        ? "bg-gradient-to-r from-[#7C3AED]/90 to-[#4F46E5]/90 text-white shadow-[0_0_20px_rgba(124,58,237,0.45)]"
                        : "bg-white/[0.05] text-violet-100/75 hover:bg-white/[0.09] hover:text-white"
                    }`}
                  >
                    <Disc3 size={13} />
                    <span>Visualizer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("about")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeTab === "about"
                        ? "bg-gradient-to-r from-[#7C3AED]/90 to-[#4F46E5]/90 text-white shadow-[0_0_20px_rgba(124,58,237,0.45)]"
                        : "bg-white/[0.05] text-violet-100/75 hover:bg-white/[0.09] hover:text-white"
                    }`}
                  >
                    <Info size={13} />
                    <span>About</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => void toggleFullscreen()}
                  aria-label="Toggle fullscreen"
                  className="rounded-lg p-1.5 text-violet-200/75 transition hover:bg-white/[0.08] hover:text-white"
                >
                  <Maximize2 size={14} />
                </button>
              </div>

              {activeTab === "lyrics" && (
                <div
                  ref={lyricsContainerRef}
                  className="mt-6 h-[min(58vh,620px)] min-h-[300px] space-y-5 overflow-y-auto overscroll-contain scroll-smooth px-2 pb-6 text-center [scrollbar-width:thin] [scrollbar-color:rgba(167,139,250,0.45)_transparent]"
                >
                  {songLyrics.length > 0 ? (
                    songLyrics.map((line, index) => {
                      const isActive = index === activeLyricIdx;

                      const sectionLabel =
                        line.section &&
                        (index === 0 || songLyrics[index - 1]?.section !== line.section)
                          ? line.section
                          : "";

                      return (
                        <React.Fragment key={`${song.id}-${index}-${line.time ?? "untimed"}`}>
                          {sectionLabel && (
                            <p className="pb-1 pt-5 text-[10px] font-bold uppercase tracking-[0.32em] text-violet-200/65">
                              {sectionLabel}
                            </p>
                          )}
                          <button
                          ref={isActive ? activeLyricRef : undefined}
                          type="button"
                          onClick={() => {
                            if (typeof line.time === "number") onSeek(line.time);
                          }}
                          disabled={typeof line.time !== "number"}
                          className={`block w-full transition-all duration-200 ${
                            isActive
                              ? "scale-[1.03] bg-gradient-to-r from-fuchsia-300 via-violet-200 to-cyan-200 bg-clip-text text-2xl font-black tracking-tight text-transparent drop-shadow-[0_0_22px_rgba(192,132,252,0.65)]"
                              : "text-base font-medium text-white/40 transition-colors hover:text-white/85"
                          }`}
                        >
                          {typeof line.bar === "number" && (
                            <span className="mb-1 block text-[9px] font-semibold tracking-wider text-white/30">
                              BAR {line.bar}
                              {typeof line.time === "number"
                                ? ` · ${Math.floor(line.time / 60)}:${(line.time % 60).toFixed(1).padStart(4, "0")}`
                                : ""}
                            </span>
                          )}
                          {line.text}
                          </button>
                        </React.Fragment>
                      );
                    })
                  ) : (
                    <p className="py-8 text-sm text-white/45">
                      Lyrics are not available for this track yet.
                    </p>
                  )}
                </div>
              )}

              {activeTab === "visualizer" && (
                <div className="mt-6 space-y-4 pb-6 text-center">
                  <p className="text-sm font-semibold text-cyan-200">
                    {spatialOrbit ? "Spatial 3D Orbit Active" : "Harmonic Field Ready"}
                  </p>
                  <p className="text-xs text-violet-200/75">
                    Experience {song?.title || "BECALIVE"} across MoonWave&apos;s violet and cyan soundscape.
                  </p>
                  <button
                    type="button"
                    onClick={toggleSpatialOrbit}
                    className="rounded-full bg-violet-500/25 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-500/40"
                  >
                    {spatialOrbit ? "Disable Spatial 3D" : "Enable Spatial 3D"}
                  </button>
                </div>
              )}

              {activeTab === "about" && (
                <div className="mt-6 space-y-3 pb-6 text-left text-xs leading-relaxed text-violet-100/85">
                  <p className="text-sm font-bold text-white">
                    {song?.title || "BECALIVE"} — {song?.artist || "Moon Gupta"}
                  </p>
                  <p>
                    A musical message that transcends boundaries, uniting hearts, inspiring kindness, and reminding us we are human.
                  </p>
                </div>
              )}

              {/* Subtle Blended Spectrum Ribbon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 bottom-2 flex h-4 items-end justify-between gap-[3px] opacity-75"
              >
                {Array.from({ length: 42 }).map((_, idx) => {
                  const waveHeight = 20 + ((idx * 19 + (isPlaying ? 32 : 8)) % 76);
                  return (
                    <span
                      key={idx}
                      className="flex-1 rounded-t-full bg-gradient-to-t from-violet-500/35 via-cyan-300/65 to-white/85"
                      style={{ height: `${waveHeight}%` }}
                    />
                  );
                })}
              </div>
            </aside>
          </main>

          {/* Frameless Bottom Transport Flow */}
          <footer className="relative z-20 mx-auto flex w-full max-w-[1520px] flex-col items-center justify-between gap-4 px-6 pb-6 sm:px-10 lg:flex-row">
            {/* Left Track Identity */}
            <div className="flex w-full items-center justify-between gap-3 rounded-full bg-white/[0.04] px-4 py-2 backdrop-blur-xl lg:w-auto lg:min-w-[290px]">
              <div className="flex items-center gap-3">
                <img
                  src={song?.image || "/covers/becalive.jpg"}
                  alt={song?.title || "BECALIVE"}
                  className="h-11 w-11 rounded-full object-cover shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                />
                <div className="leading-tight">
                  <div className="text-[10px] font-medium text-violet-200/70">
                    Now Playing
                  </div>
                  <div className="text-sm font-black tracking-tight text-white">
                    {song?.title || "BECALIVE"}
                  </div>
                  <div className="text-xs text-violet-200/75">
                    {song?.artist || "Moon Gupta"}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-3 py-1 text-[11px] font-semibold text-violet-100">
                <Sparkles size={11} className="text-cyan-300" />
                <span>MoonWave</span>
              </span>
            </div>

            {/* Center Transport & Progress */}
            <div className="flex w-full max-w-[540px] flex-col items-center gap-2">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={toggleShuffle}
                  aria-label="Shuffle"
                  className={`transition ${
                    shuffle ? "text-cyan-300" : "text-violet-200/70 hover:text-white"
                  }`}
                >
                  <Shuffle size={16} />
                </button>

                <button
                  type="button"
                  onClick={previousSong}
                  aria-label="Previous"
                  className="text-white/90 transition hover:scale-105 hover:text-cyan-200"
                >
                  <SkipBack size={20} className="fill-current" />
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#06B6D4] text-white shadow-[0_0_34px_rgba(124,58,237,0.75)] transition hover:scale-105"
                >
                  {isPlaying ? (
                    <Pause size={20} className="fill-current" />
                  ) : (
                    <Play size={20} className="ml-0.5 fill-current" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={nextSong}
                  aria-label="Next"
                  className="text-white/90 transition hover:scale-105 hover:text-cyan-200"
                >
                  <SkipForward size={20} className="fill-current" />
                </button>

                <button
                  type="button"
                  onClick={toggleRepeat}
                  aria-label="Repeat"
                  className={`transition ${
                    repeatMode !== "off"
                      ? "text-cyan-300"
                      : "text-violet-200/70 hover:text-white"
                  }`}
                >
                  <Repeat size={16} />
                </button>
              </div>

              <div className="flex w-full items-center gap-3 text-xs font-medium tabular-nums text-violet-100/80">
                <span>{formatClock(clampedTime)}</span>
                <div className="relative flex h-4 flex-1 items-center">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-400 via-cyan-300 to-sky-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={safeDuration}
                    step={0.5}
                    value={clampedTime}
                    onChange={(e) => onSeek(Number(e.target.value))}
                    aria-label="Seek"
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </div>
                <span>{formatClock(safeDuration)}</span>
              </div>
            </div>

            {/* Right Spatial 3D, Volume & Fullscreen */}
            <div className="flex w-full items-center justify-between gap-3 rounded-full bg-white/[0.04] px-4 py-2 backdrop-blur-xl lg:w-auto">
              <button
                type="button"
                onClick={toggleSpatialOrbit}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  spatialOrbit
                    ? "bg-cyan-400/25 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                    : "bg-white/[0.05] text-white/85 hover:bg-white/[0.1]"
                }`}
              >
                <Box size={13} className="text-cyan-300" />
                <span>Spatial 3D</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setVolume(volume > 0 ? 0 : 0.8)}
                  aria-label="Toggle volume"
                  className="text-white/85 transition hover:text-cyan-200"
                >
                  {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Volume"
                  className="h-1.5 w-20 cursor-pointer accent-violet-400"
                />
              </div>

              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                aria-label="Fullscreen"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.05] text-white/85 transition hover:bg-white/[0.1] hover:text-white"
              >
                <Maximize2 size={14} />
              </button>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
