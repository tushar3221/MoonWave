"use client";

import { getActiveLyricIndex } from "@/lib/lyrics/sync";
import { useSongLyrics } from "@/app/hooks/useSongLyrics";

import Image from "next/image";
import Link from "next/link";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Disc3,
  Heart,
  Info,
  ListMusic,
  Mic2,
  Play,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import { useLibrary } from "@/app/context/LibraryProvider";
import {
  BECALIVE_EXPERIENCES,
  type BecalveExperience,
} from "@/app/player/sonicEngine";

type PanelTab = "lyrics" | "queue" | "about";

export default function NowPlayingExact() {
  const { navigate } = useMoonWaveNavigation();
  const {
    songs,
    currentSong,
    currentTime,
    isPlaying,
    playSong,
    toggleLike,
    queue,
    becaliveExperience,
    selectBecalveExperience,
  } = usePlayer();
  const { isFavorite } = useLibrary();

  const [activeTab, setActiveTab] = useState<PanelTab>("lyrics");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const lyricRef = useRef<HTMLDivElement | null>(null);

  const activeSong = useMemo(() => {
    return (
      currentSong ??
      songs.find((s) => s.title?.toLowerCase().includes("becalive")) ??
      songs[0] ??
      null
    );
  }, [currentSong, songs]);

  const isLiked = activeSong ? isFavorite(activeSong.id) : false;

  const songLyrics = useSongLyrics(
    activeSong?.id,
    activeSong?.lyrics ?? []
  );

  // Press "H" to return to Home (/)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key.toLowerCase() === "h") {
        event.preventDefault();
        navigate("/");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  const handleSelectExp = (exp: BecalveExperience) => {
    selectBecalveExperience(exp.id);
    const becaliveTrack = songs.find((s) =>
      s.title?.toLowerCase().includes("becalive")
    );
    if (
      becaliveTrack &&
      (!activeSong || !activeSong.title?.toLowerCase().includes("becalive"))
    ) {
      void playSong(becaliveTrack);
    }
  };

  const lyricLines = useMemo(
    () =>
      songLyrics.map((item, idx) => ({
        section:
          item.section &&
          (idx === 0 || songLyrics[idx - 1]?.section !== item.section)
            ? item.section
            : "",
        line: item.text,
        time: item.time,
        bar: item.bar,
      })),
    [songLyrics]
  );

  const activeLyricIdx = useMemo(
    () => getActiveLyricIndex(songLyrics, currentTime),
    [songLyrics, currentTime]
  );

  useEffect(() => {
    if (activeTab !== "lyrics" || activeLyricIdx < 0) return;

    const container = lyricsContainerRef.current;
    const activeLine = lyricRef.current;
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
  }, [activeLyricIdx, activeTab]);

  const upNextList = useMemo(() => {
    const fromQueue = queue.filter((s) => s.id !== activeSong?.id);
    if (fromQueue.length > 0) return fromQueue.slice(0, 3);
    return songs.filter((s) => s.id !== activeSong?.id).slice(0, 3);
  }, [queue, songs, activeSong]);

  if (!activeSong) {
    return (
      <div className="flex min-h-[540px] items-center justify-center bg-[#04030e] text-white/60">
        Your MoonWave listening session will appear here.
      </div>
    );
  }

  return (
    <section className="relative isolate flex min-h-dvh w-full max-w-full flex-col justify-between overflow-x-hidden bg-[#04030e] px-4 pb-36 pt-5 text-white sm:px-7 lg:px-9">
      {/* Rich Multi-Layer Cosmic Nebula, Planet & Horizon Background */}
      <div className="pointer-events-none fixed inset-0 -z-20">
        <Image
          unoptimized
          src="/moonwave/assets/now-playing-bg.png"
          alt="MoonWave Cosmic Stage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 34% 44%, rgba(139,92,246,0.34), rgba(34,211,238,0.16) 44%, rgba(4,3,14,0.88) 84%)",
          }}
        />        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(180deg, rgba(4,3,14,0) 0%, rgba(4,3,14,0.94) 100%)",
          }}
        />
      </div>

      {/* Top Bar */}
      <div className="relative z-10 mb-5 flex items-center justify-between gap-4">
        <Link
          href="/"
          prefetch
          title="Press H to go Home"
          className="inline-flex items-center gap-2 rounded-full bg-[#0a071e]/75 px-4 py-1.5 text-xs font-semibold text-violet-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:bg-violet-500/25 hover:text-cyan-200"
        >
          <ArrowLeft size={14} />
          <span>Home</span>
          <kbd className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-cyan-200">
            H
          </kbd>
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-cyan-300/90">
            NOW PLAYING · {becaliveExperience.shortLabel}
          </span>
        </div>
      </div>

      {/* Open 2-Column Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-full flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.82fr)]">
        {/* Left / Center: Luxurious Dimensional Globe & Orbital Constellation */}
        <div className="flex flex-col items-center justify-center py-4 text-center">
          <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[400px] sm:w-[400px]">
            {/* Outer Ambient Aura */}
            <div
              className="pointer-events-none absolute inset-1 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(56,189,248,0.22) 25%, rgba(139,92,246,0.24) 60%, transparent 76%)",
              }}
            />

            {/* Primary Orbital Track Ring */}
            <div className="pointer-events-none absolute inset-[22px] rounded-full border border-cyan-300/35 shadow-[0_0_36px_rgba(56,189,248,0.25),inset_0_0_24px_rgba(139,92,246,0.18)]" />

            {/* Secondary Inner Harmonic Ring */}
            <div
              className={`pointer-events-none absolute inset-[46px] rounded-full border border-dashed border-violet-300/35 ${
                isPlaying ? "animate-[spin_48s_linear_infinite]" : ""
              }`}
            />

            {/* Equatorial Tilted Luxury Halo */}
            <div
              className="pointer-events-none absolute inset-[14px] rounded-full border border-white/10"
              style={{
                transform: "rotateX(68deg) rotateZ(-18deg)",
              }}
            />

            {/* Central Luxury Globe */}
            <div
              className={`relative flex h-[212px] w-[212px] items-center justify-center overflow-hidden rounded-full shadow-[0_24px_80px_rgba(124,58,237,0.62),0_0_120px_rgba(34,211,238,0.34),inset_0_0_38px_rgba(255,255,255,0.22)] sm:h-[248px] sm:w-[248px] ${
                isPlaying ? "animate-[spin_64s_linear_infinite]" : ""
              }`}
            >
              {/* Sculpted Dual-Hemisphere Ocean & Solar Amber Core */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(118deg, #0f3d68 0%, #1d70b8 28%, #38bdf8 47%, #fb923c 53%, #ea580c 78%, #7c2d12 100%)",
                }}
              />

              {/* Atmospheric Top-Left Specular Highlight & Deep Limb Shadow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 30% 24%, rgba(255,255,255,0.42) 0%, rgba(186,230,253,0.14) 26%, rgba(4,3,16,0.28) 68%, rgba(3,2,12,0.86) 100%)",
                }}
              />

              {/* Subtle Meridian & Horizon Rim */}
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/30" />

              <span className="relative z-10 select-none text-2xl font-black tracking-[0.16em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.92)] sm:text-3xl">
                BECALIVE
              </span>
            </div>

            {/* 8 Numbered Orbital Nodes (1..8) */}
            {BECALIVE_EXPERIENCES.slice(0, 8).map((exp, idx) => {
              const isSelected = exp.id === becaliveExperience.id;
              const isHovered = exp.id === hoveredId;
              const angleDeg = -90 + idx * 45;
              const rad = (angleDeg * Math.PI) / 180;
              const radiusPct = 44.5;
              const xPct = 50 + radiusPct * Math.cos(rad);
              const yPct = 50 + radiusPct * Math.sin(rad);
              const isCyanNode = idx < 3;

              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleSelectExp(exp)}
                  onMouseEnter={() => setHoveredId(exp.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  title={`${exp.label} — ${exp.tagline}`}
                  aria-label={`Dimension ${idx + 1}: ${exp.shortLabel}`}
                  style={{
                    left: `${xPct}%`,
                    top: `${yPct}%`,
                    transform: `translate(-50%, -50%) scale(${
                      isSelected ? 1.16 : isHovered ? 1.09 : 1
                    })`,
                    background: isCyanNode
                      ? "radial-gradient(circle at 32% 28%, #7dd3fc, #38bdf8 48%, #0369a1 100%)"
                      : "radial-gradient(circle at 32% 28%, #e9d5ff, #c084fc 48%, #6b21a8 100%)",
                    boxShadow: isSelected
                      ? "0 0 26px rgba(255,255,255,0.92), 0 0 18px rgba(34,211,238,0.85)"
                      : "0 0 18px rgba(139,92,246,0.62), inset 0 1px 2px rgba(255,255,255,0.65)",
                  }}
                  className="group/orb absolute z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-xs font-black text-white transition-all duration-200 sm:h-10 sm:w-10"
                >
                  <span className="drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]">
                    {idx + 1}
                  </span>
                  <span className="pointer-events-none absolute -top-7 hidden whitespace-nowrap rounded-full bg-[#090617]/95 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow group-hover/orb:block">
                    {exp.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Title, Heart & Artist / Mode Block */}
          <div className="mt-4 flex flex-col items-center">
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-black tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] sm:text-3xl">
                {activeSong.title}
              </h1>
              <button
                type="button"
                onClick={() => toggleLike(activeSong)}
                aria-label={isLiked ? "Unlike song" : "Like song"}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08] backdrop-blur-md transition hover:bg-white/15"
                style={{
                  color: isLiked ? "#22d3ee" : "rgba(255,255,255,0.82)",
                }}
              >
                <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
              </button>
            </div>
            <p className="mt-1 text-xs font-semibold text-violet-100/85 drop-shadow sm:text-sm">
              {activeSong.artist} · {becaliveExperience.shortLabel}
            </p>
          </div>
        </div>

        {/* Right Column: Open Cosmic Glass Lyrics / Queue / About + Up Next */}
        <div className="flex flex-col gap-5">
          <div className="rounded-[26px] bg-[#08061a]/72 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.58)] backdrop-blur-2xl sm:p-5">
            <div className="mb-4 grid grid-cols-3 gap-2 rounded-full bg-[#050412]/75 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("lyrics")}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
                  activeTab === "lyrics"
                    ? "bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                    : "text-white/65 hover:text-white"
                }`}
              >
                <Mic2 size={13} />
                <span>Lyrics</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("queue")}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
                  activeTab === "queue"
                    ? "bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                    : "text-white/65 hover:text-white"
                }`}
              >
                <ListMusic size={13} />
                <span>Queue</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("about")}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
                  activeTab === "about"
                    ? "bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                    : "text-white/65 hover:text-white"
                }`}
              >
                <Info size={13} />
                <span>About</span>
              </button>
            </div>

            {activeTab === "lyrics" && (
              <div
                ref={lyricsContainerRef}
                className="h-[min(58vh,520px)] min-h-[280px] space-y-4 overflow-y-auto overscroll-contain scroll-smooth pr-2 text-left [scrollbar-width:thin] [scrollbar-color:rgba(167,139,250,0.45)_transparent]"
              >
                {lyricLines.length > 0 ? (
                  lyricLines.map((item, idx) => {
                    const focused = idx === activeLyricIdx;
                    return (
                      <div
                        key={`${item.line}-${idx}`}
                        ref={focused ? lyricRef : undefined}
                        className="space-y-0.5"
                      >
                        {item.section && (
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-200/90">
                            {item.section}
                          </p>
                        )}
                        {typeof item.bar === "number" && (
                          <p className="text-[9px] font-semibold tracking-wider text-white/30">
                            BAR {item.bar}
                            {typeof item.time === "number"
                              ? ` · ${Math.floor(item.time / 60)}:${(item.time % 60).toFixed(1).padStart(4, "0")}`
                              : ""}
                          </p>
                        )}
                        <p
                          className={`text-xs sm:text-sm transition-colors ${
                            focused
                              ? "scale-[1.01] font-extrabold text-white drop-shadow-[0_0_14px_rgba(167,139,250,0.55)]"
                              : "font-medium text-white/45"
                          }`}
                        >
                          {item.line}
                        </p>
                      </div>
                    );
                  })
                ) : (
                  <p className="py-5 text-center text-xs text-white/45">
                    Lyrics are not available for this track yet.
                  </p>
                )}
              </div>
            )}

            {activeTab === "queue" && (
              <div className="max-h-[215px] space-y-2 overflow-y-auto pr-1 text-left">
                {upNextList.map((song, idx) => (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => void playSong(song)}
                    className="flex w-full items-center justify-between gap-2.5 rounded-xl bg-white/[0.04] px-3 py-2 text-left transition hover:bg-violet-500/20"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white">
                        {idx + 1}. {song.title}
                      </p>
                      <p className="truncate text-[11px] text-white/65">
                        {song.artist}
                      </p>
                    </div>
                    <Play size={12} className="shrink-0 fill-current text-cyan-300" />
                  </button>
                ))}
              </div>
            )}

            {activeTab === "about" && (
              <div className="max-h-[215px] space-y-2.5 overflow-y-auto pr-1 text-left">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                  <Disc3 size={14} />
                  <span>{activeSong.title}</span>
                </div>
                <p className="text-xs leading-relaxed text-white/80">
                  Performed by{" "}
                  <span className="font-semibold text-white">
                    {activeSong.artist}
                  </span>{" "}
                  inside the MoonWave universe, tuned to{" "}
                  <span className="font-semibold text-cyan-200">
                    {becaliveExperience.label}
                  </span>
                  .
                </p>
              </div>
            )}
          </div>

          {/* Up Next Panel */}
          <div className="rounded-[26px] bg-[#08061a]/68 p-4 shadow-[0_20px_52px_rgba(0,0,0,0.52)] backdrop-blur-2xl sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-white/90">
                Up Next ({upNextList.length})
              </h2>
            </div>

            <div className="space-y-2">
              {upNextList.map((song, idx) => (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => void playSong(song)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3 py-2 text-left transition hover:bg-violet-500/20"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="text-xs font-bold text-cyan-300">
                      {idx + 1}.
                    </span>
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        unoptimized
                        src={song.image || "/moonwave/assets/cover.png"}
                        alt={song.title}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-white">
                        {song.title}
                      </p>
                      <p className="truncate text-[10.5px] text-white/65">
                        {song.artist}
                      </p>
                    </div>
                  </div>
                  <Play size={12} className="shrink-0 fill-current text-violet-300" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
