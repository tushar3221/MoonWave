"use client";

import Image from "next/image";
import "./library-reference.css";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bell,
  Heart,
  LayoutGrid,
  List,
  Pause,
  Play,
  Search,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { useLibrary } from "../context/LibraryProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";

interface LibraryModeCard {
  id: BecalveExperienceId;
  num: string;
  title: string;
  subtitle: string;
  category: "spatial" | "performance" | "core";
  image: string;
  duration: string;
}

const LIBRARY_MODE_CARDS: LibraryModeCard[] = [
  {
    id: "original",
    num: "01",
    title: "8D Instrumental",
    subtitle: "Spatial Instrumental",
    category: "core",
    image: "/moonwave/assets/library-premium/card-01.webp",
    duration: "5:53",
  },
  {
    id: "spatial-8d",
    num: "02",
    title: "8D Audio",
    subtitle: "Immersive 360°",
    category: "spatial",
    image: "/moonwave/assets/library-premium/card-02.webp",
    duration: "5:53",
  },
  {
    id: "instrumental",
    num: "03",
    title: "Instrumental",
    subtitle: "Pure Instrumental",
    category: "core",
    image: "/moonwave/assets/library-premium/card-03.webp",
    duration: "5:53",
  },
  {
    id: "live",
    num: "04",
    title: "Piano-Led Instrumental",
    subtitle: "Piano-Led Arrangement",
    category: "performance",
    image: "/moonwave/assets/library-premium/card-04.webp",
    duration: "6:12",
  },
  {
    id: "remix",
    num: "05",
    title: "Slowed + Reverb",
    subtitle: "Slow Motion & Reverb",
    category: "performance",
    image: "/moonwave/assets/library-premium/card-05.webp",
    duration: "5:38",
  },
  {
    id: "vocal",
    num: "06",
    title: "Vocal Boost",
    subtitle: "Vocal Clarity",
    category: "performance",
    image: "/moonwave/assets/library-premium/card-06.webp",
    duration: "5:53",
  },
  {
    id: "atmospheric",
    num: "07",
    title: "Atmosphere",
    subtitle: "FX Boost",
    category: "spatial",
    image: "/moonwave/assets/library-premium/card-07.webp",
    duration: "6:18",
  },
  {
    id: "moonwave-signature",
    num: "08",
    title: "BECALIVE Signature",
    subtitle: "Human Nature",
    category: "core",
    image: "/moonwave/assets/library-premium/card-08.webp",
    duration: "5:53",
  },
];

import {
  Layers as LibraryLayers,
  AudioWaveform as LibraryWaveform,
  Music2 as LibraryMusic,
  Crown as LibraryCrown,
  ChevronDown as LibraryChevron,
} from "lucide-react";

type ModeFilter = "all" | "favorites" | "spatial" | "performance" | "instrumental" | "signature";

export default function LibraryPage() {
  const [savedExpanded, setSavedExpanded] = useState(false);
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    isPlaying,
    playSong,
    togglePlay,
    becaliveExperience,
  } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<ModeFilter>("all");
  const [savedModes, setSavedModes] = useState<BecalveExperienceId[]>([
    "original",
    "spatial-8d",
    "moonwave-signature",
  ]);

  const becaliveSong = useMemo(() => {
    return (
      songs.find(
        (s) =>
          s.id === "becalive" ||
          s.title?.toLowerCase().includes("becalive") ||
          s.album?.toLowerCase().includes("becalive")
      ) ??
      currentSong ??
      songs[0] ??
      null
    );
  }, [songs, currentSong]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  const toggleSavedMode = (modeId: BecalveExperienceId) => {
    setSavedModes((prev) =>
      prev.includes(modeId)
        ? prev.filter((id) => id !== modeId)
        : [...prev, modeId]
    );
  };

  const visibleModes = useMemo(() => {
    if (filter === "favorites") {
      return LIBRARY_MODE_CARDS.filter((m) => savedModes.includes(m.id));
    }
    if (filter === "spatial") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "spatial-8d" || m.id === "original"
      );
    }
    if (filter === "performance") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "vocal" || m.id === "live"
      );
    }
    if (filter === "instrumental") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "instrumental" || m.id === "original"
      );
    }
    if (filter === "signature") {
      return LIBRARY_MODE_CARDS.filter((m) =>
        m.id === "moonwave-signature"
      );
    }
    return LIBRARY_MODE_CARDS;
  }, [filter, savedModes]);

  const savedTracks = useMemo(() => {
    const liked = songs.filter((s) => isFavorite(s.id));
    return liked.length > 0 ? liked : songs.slice(0, 6);
  }, [songs, isFavorite]);

  const handlePlayMode = (modeId: BecalveExperienceId) => {
    if (!becaliveSong) {
      void togglePlay();
      return;
    }
    if (currentSong?.id === becaliveSong.id && becaliveExperience.id === modeId) {
      void togglePlay();
    } else {
      void playSong(becaliveSong, modeId);
    }
  };

  return (
    <div className="mw-library-premium relative flex min-h-dvh w-full overflow-x-hidden bg-[#04030f] text-white">
      {/* Unified Cosmic Backdrop */}
      <div className="mw-library-background pointer-events-none absolute inset-x-0 top-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/moonwave/assets/library-premium/hero.webp')",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(124,58,237,0.24),transparent_54%),radial-gradient(circle_at_84%_72%,rgba(6,182,212,0.16),transparent_56%)]" />
        <div className="absolute inset-0 bg-[#04030f]/60" />
      </div>

      {/* Full-Bleed Main Stage (Zero Left/Right Gutter Gaps, Zero Box Outlines) */}
      <main className="mw-library-main relative z-10 min-w-0 flex-1 overflow-y-auto px-0 pb-36 pt-4">
        <div className="mw-library-stage w-full max-w-full px-4 sm:px-6 lg:px-8">
          {/* Top Search & Utility Bar */}
          <header className="mw-library-header flex items-center justify-between gap-4">
            <div className="hidden w-12 sm:block" />

            <button
              type="button"
              onClick={openSearch}
              className="flex h-10 w-full max-w-[460px] items-center justify-between rounded-full bg-[#0b0822]/80 px-4 text-left text-[12.5px] text-violet-200/75 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition hover:bg-[#130e38]/90 hover:text-white"
            >
              <span className="flex items-center gap-2.5 truncate">
                <Search className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                <span className="truncate">Search your BECALIVE library...</span>
              </span>
              <kbd className="ml-2 shrink-0 rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold text-violet-200/85">
                ⌘ K
              </kbd>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePlayMode("spatial-8d")}
                aria-label="Activate Spatial 8D"
                title="Spatial 8D Mode"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0d0928]/85 text-violet-200/85 shadow-[0_6px_20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition hover:bg-cyan-500/25 hover:text-cyan-200"
              >
                <Activity className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={openSearch}
                aria-label="Quick Search"
                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0d0928]/85 text-violet-200/85 shadow-[0_6px_20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition hover:bg-violet-500/25 hover:text-white"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </button>
              <Link
                href="/becalive"
                aria-label="BECALIVE Hub"
                className="relative h-9 w-9 overflow-hidden rounded-full shadow-[0_0_20px_rgba(139,92,246,0.55)] transition hover:scale-105"
              >
                <Image
                  unoptimized
                  src="/moonwave/assets/cover.png"
                  alt="BECALIVE"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </Link>
            </div>
          </header>

          {/* Header & Filter Controls */}
          <section className="mw-library-heading flex flex-col gap-4 pt-1">
            <div>
              <div className="mb-1 inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-cyan-300/90">
                <Sparkles className="h-3.5 w-3.5" />
                <span>YOUR MUSIC LIBRARY</span>
              </div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-[38px]">
                Your <span>BECALIVE</span> Collection
              </h1>
              <p className="mt-1 text-xs text-violet-200/70 sm:text-[13.5px]">
                Your saved experiences, favorite dimensions, and curated transmissions
              </p>
            </div>

            <div className="mw-library-filters flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: "All Modes", icon: LayoutGrid },
                  { id: "favorites", label: "Favorites", icon: Heart },
                  { id: "spatial", label: "Spatial", icon: LibraryLayers },
                  { id: "performance", label: "Vocal & Live", icon: LibraryWaveform },
                  { id: "instrumental", label: "Instrumental", icon: LibraryMusic },
                  { id: "signature", label: "Signature", icon: LibraryCrown },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] text-white shadow-[0_6px_22px_rgba(124,58,237,0.45)]"
                        : "bg-[#0e0a2a]/80 text-violet-200/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <tab.icon size={15} aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}

              <div className="mw-library-view ml-auto flex items-center rounded-full bg-[#0e0a2a]/85 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                    viewMode === "grid"
                      ? "bg-violet-600 text-white shadow-[0_0_14px_rgba(139,92,246,0.5)]"
                      : "text-violet-200/65 hover:text-white"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                    viewMode === "list"
                      ? "bg-violet-600 text-white shadow-[0_0_14px_rgba(139,92,246,0.5)]"
                      : "text-violet-200/65 hover:text-white"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* 8 BECALIVE Experience Cards (Grid or List, Borderless, Filled with mode-01..08.png) */}
          {visibleModes.length === 0 ? (
            <section className="rounded-[24px] bg-[#0a0720]/80 p-10 text-center shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
              <p className="text-sm font-bold text-white">
                No favorite modes selected yet
              </p>
              <p className="mt-1 text-xs text-violet-200/65">
                Tap the heart icon on any BECALIVE dimension to save it here.
              </p>
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] px-5 py-2 text-xs font-bold text-white shadow-[0_8px_24px_rgba(124,58,237,0.45)]"
              >
                Show All 8 Dimensions
              </button>
            </section>
          ) : viewMode === "grid" ? (
            <section className="mw-library-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {visibleModes.map((mode) => {
                const isSelected = becaliveExperience.id === mode.id;
                const isModePlaying =
                  isSelected &&
                  isPlaying &&
                  becaliveSong &&
                  currentSong?.id === becaliveSong.id;
                const liked = savedModes.includes(mode.id);

                return (
                  <div
                    key={mode.id}
                    onClick={() => handlePlayMode(mode.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        handlePlayMode(mode.id);
                      }
                    }}
                    className={`mw-library-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-[#08051c] p-5 transition duration-300 ${
                      isSelected
                        ? "shadow-[0_20px_50px_rgba(34,211,238,0.32),0_0_36px_rgba(139,92,246,0.42)]"
                        : "shadow-[0_16px_42px_rgba(0,0,0,0.58)] hover:shadow-[0_22px_50px_rgba(124,58,237,0.34)]"
                    }`}
                  >
                    <Image
                      unoptimized
                      src={mode.image}
                      alt={mode.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="mw-library-art pointer-events-none object-cover object-center opacity-100 transition duration-500 group-hover:opacity-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.22) 0%, transparent 35%, rgba(4,3,15,0.82) 100%)",
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-violet-100/90 backdrop-blur-md">
                        {isSelected ? "ACTIVE · " + mode.num : mode.num}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSavedMode(mode.id);
                          }}
                          aria-label={
                            liked
                              ? `Remove ${mode.title} from favorites`
                              : `Save ${mode.title} to favorites`
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white/85 backdrop-blur-md transition hover:scale-105 hover:bg-black/70"
                        >
                          <Heart
                            className="h-3.5 w-3.5"
                            fill={liked ? "#f2d29a" : "none"}
                            color={liked ? "#f2d29a" : "currentColor"}
                          />
                        </button>

                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full text-white backdrop-blur-md transition group-hover:scale-105 ${
                            isSelected
                              ? "bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
                              : "bg-black/50 group-hover:bg-violet-600"
                          }`}
                        >
                          {isModePlaying ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <h2 className="text-lg font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xl">
                        {mode.title}
                      </h2>
                      <p className="mt-0.5 text-xs italic text-violet-100/85 drop-shadow">
                        {mode.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </section>
          ) : (
            <section className="space-y-2.5">
              {visibleModes.map((mode) => {
                const isSelected = becaliveExperience.id === mode.id;
                const liked = savedModes.includes(mode.id);
                return (
                  <div
                    key={mode.id}
                    onClick={() => handlePlayMode(mode.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        handlePlayMode(mode.id);
                      }
                    }}
                    className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl bg-[#0a0720]/80 p-3 backdrop-blur-xl transition hover:bg-[#130e36]/90 ${
                      isSelected
                        ? "shadow-[0_0_28px_rgba(34,211,238,0.28)]"
                        : "shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          unoptimized
                          src={mode.image}
                          alt={mode.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-cyan-300">
                            {mode.num}
                          </span>
                          <p className="truncate text-sm font-extrabold text-white">
                            {mode.title}
                          </p>
                        </div>
                        <p className="truncate text-xs text-violet-200/70">
                          {mode.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs text-violet-200/55 sm:inline">
                        —
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSavedMode(mode.id);
                        }}
                        aria-label="Toggle favorite mode"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-white/80 hover:bg-white/15"
                      >
                        <Heart
                          className="h-3.5 w-3.5"
                          fill={liked ? "#f2d29a" : "none"}
                          color={liked ? "#f2d29a" : "currentColor"}
                        />
                      </button>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600/80 text-white transition group-hover:bg-violet-500">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* Saved Transmissions & Tracks (Frameless Rows) */}
          {savedTracks.length > 0 && (
            <section className="mw-library-saved space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="mw-library-transmission-copy">
                  <div className="mw-library-transmission-icon">
                    <LibraryWaveform size={25} />
                  </div>
                  <div>
                  <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    Saved Transmissions
                  </h2>
                  <p className="text-xs text-violet-200/65">
                    Instant playback across your MoonWave library
                  </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSavedExpanded(v => !v)}
                  aria-expanded={savedExpanded}
                  aria-controls="library-saved-tracks"
                  className="mw-library-saved-toggle"
                >
                  {savedTracks.length} {savedTracks.length === 1 ? "Track" : "Tracks"}
                  <LibraryChevron
                    size={14}
                    className={savedExpanded ? "rotate-180" : ""}
                  />
                </button>
              </div>

              <div
                id="library-saved-tracks"
                hidden={!savedExpanded}
                className={savedExpanded ? "grid grid-cols-1 gap-2.5 md:grid-cols-2" : "hidden"}
              >
                {savedTracks.map((song) => {
                  const active = currentSong?.id === song.id && (song.id !== "becalive" || becaliveExperience.id === "master");
                  const songLiked = isFavorite(song.id);
                  return (
                    <div
                      key={song.id}
                      onClick={() => void playSong(song)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                          e.preventDefault();
                          void playSong(song);
                        }
                      }}
                      className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-[#09061d]/85 p-3 backdrop-blur-xl transition hover:bg-[#130e36] ${
                        active
                          ? "shadow-[0_0_26px_rgba(139,92,246,0.35)]"
                          : "shadow-[0_10px_24px_rgba(0,0,0,0.4)]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            unoptimized
                            src={song.image || "/moonwave/assets/cover.png"}
                            alt={song.title}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-white sm:text-sm">
                            {song.title}
                          </p>
                          <p className="truncate text-[11px] text-violet-200/65">
                            {song.artist}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(song.id);
                          }}
                          aria-label="Favorite track"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.05] text-white/80 transition hover:bg-white/15"
                        >
                          <Heart
                            className="h-3.5 w-3.5"
                            fill={songLiked ? "#f2d29a" : "none"}
                            color={songLiked ? "#f2d29a" : "currentColor"}
                          />
                        </button>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-violet-500">
                          {active && isPlaying ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
