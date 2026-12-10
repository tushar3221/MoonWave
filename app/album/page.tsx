"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  Disc3,
  Heart,
  Pause,
  Play,
  Search,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { useLibrary } from "../context/LibraryProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";

interface AlbumEditionCard {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  artist: string;
  mode: BecalveExperienceId;
  group: "core" | "spatial" | "performance";
  image: string;
  year: string;
}

const ALBUM_EDITIONS: AlbumEditionCard[] = [
  {
    id: "becalive-core",
    code: "01",
    title: "BECALIVE — Original Master",
    subtitle: "Pure Studio · A Message For The World",
    artist: "Moon Gupta",
    mode: "original",
    group: "core",
    image: "/moonwave/assets/modes/mode-01.png",
    year: "2025",
  },
  {
    id: "becalive-spatial-8d",
    code: "02",
    title: "BECALIVE — Spatial 8D Orbit",
    subtitle: "Immersive 360° Headphone Stage",
    artist: "Moon Gupta",
    mode: "spatial-8d",
    group: "spatial",
    image: "/moonwave/assets/modes/mode-02.png",
    year: "2025",
  },
  {
    id: "becalive-instrumental",
    code: "03",
    title: "BECALIVE — Orchestral Score",
    subtitle: "Harmonic Architecture & Pure Flow",
    artist: "Moon Gupta",
    mode: "instrumental",
    group: "core",
    image: "/moonwave/assets/modes/mode-03.png",
    year: "2025",
  },
  {
    id: "becalive-live",
    code: "04",
    title: "BECALIVE — Live Stage",
    subtitle: "Arena Dynamics & Human Pulse",
    artist: "Moon Gupta",
    mode: "live",
    group: "performance",
    image: "/moonwave/assets/modes/mode-04.png",
    year: "2025",
  },
  {
    id: "becalive-remix",
    code: "05",
    title: "BECALIVE — Elevated Remix",
    subtitle: "Sub-Bass Drive & Kinetic Orbit",
    artist: "Moon Gupta",
    mode: "remix",
    group: "performance",
    image: "/moonwave/assets/modes/mode-05.png",
    year: "2025",
  },
  {
    id: "becalive-vocal",
    code: "06",
    title: "BECALIVE — Vocal Essence",
    subtitle: "Intimate Emotion & Warm Midrange",
    artist: "Moon Gupta",
    mode: "vocal",
    group: "performance",
    image: "/moonwave/assets/modes/mode-06.png",
    year: "2025",
  },
  {
    id: "becalive-atmospheric",
    code: "07",
    title: "BECALIVE — Cosmic Atmosphere",
    subtitle: "Weightless Ambient Drift",
    artist: "Moon Gupta",
    mode: "atmospheric",
    group: "spatial",
    image: "/moonwave/assets/modes/mode-07.png",
    year: "2025",
  },
  {
    id: "becalive-signature",
    code: "08",
    title: "BECALIVE — MoonWave Signature",
    subtitle: "Violet & Cyan Flagship Edition",
    artist: "Moon Gupta",
    mode: "moonwave-signature",
    group: "core",
    image: "/moonwave/assets/modes/mode-08.png",
    year: "2025",
  },
];

type AlbumFilter = "all" | "core" | "spatial" | "performance";

export default function AlbumPage() {
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    isPlaying,
    playSong,
    togglePlay,
    becaliveExperience,
    selectBecalveExperience,
  } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();

  const [filter, setFilter] = useState<AlbumFilter>("all");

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

  const filteredEditions = useMemo(() => {
    if (filter === "all") return ALBUM_EDITIONS;
    return ALBUM_EDITIONS.filter((item) => item.group === filter);
  }, [filter]);

  const handlePlayEdition = (item: AlbumEditionCard) => {
    selectBecalveExperience(item.mode);
    if (!becaliveSong) {
      void togglePlay();
      return;
    }
    if (
      currentSong?.id === becaliveSong.id &&
      becaliveExperience.id === item.mode
    ) {
      void togglePlay();
    } else {
      void playSong(becaliveSong);
    }
  };

  const isFeaturedPlaying = Boolean(
    isPlaying && becaliveSong && currentSong?.id === becaliveSong.id
  );

  return (
    <div className="relative flex min-h-dvh w-full overflow-x-hidden bg-[#04030f] text-white">
      {/* Unified Cosmic Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/moonwave/assets/about-cosmic-bg.png')",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,rgba(124,58,237,0.24),transparent_54%),radial-gradient(circle_at_84%_74%,rgba(6,182,212,0.16),transparent_56%)]" />
        <div className="absolute inset-0 bg-[#04030f]/60" />
      </div>

      {/* Full-Bleed Main Content (Zero Left/Right Gutter Gaps, Zero Box Outlines) */}
      <main className="relative z-10 min-w-0 flex-1 overflow-y-auto px-0 pb-36 pt-4">
        <div className="w-full max-w-full space-y-7 px-4 sm:px-6 lg:px-8">
          {/* Top Search & Utility Bar */}
          <header className="flex items-center justify-between gap-4">
            <div className="hidden w-12 sm:block" />

            <button
              type="button"
              onClick={openSearch}
              className="flex h-10 w-full max-w-[460px] items-center justify-between rounded-full bg-[#0b0822]/80 px-4 text-left text-[12.5px] text-violet-200/75 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition hover:bg-[#130e38]/90 hover:text-white"
            >
              <span className="flex items-center gap-2.5 truncate">
                <Search className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                <span className="truncate">Search album, editions, tracks...</span>
              </span>
              <kbd className="ml-2 shrink-0 rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold text-violet-200/85">
                ⌘ K
              </kbd>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  selectBecalveExperience("spatial-8d");
                  if (becaliveSong) void playSong(becaliveSong);
                }}
                aria-label="Spatial 8D Edition"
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
                href="/now-playing"
                aria-label="Now Playing Stage"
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

          {/* Borderless Featured Album Showcase */}
          <section className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] bg-[#09061f]/85 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.62)] backdrop-blur-2xl lg:flex-row lg:items-center lg:p-8">
            <Image
              unoptimized
              src="/moonwave/assets/becalive-hero.png"
              alt="BECALIVE Album Showcase"
              fill
              sizes="100vw"
              className="pointer-events-none object-cover object-right opacity-45"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(95deg, rgba(6,4,20,0.94) 0%, rgba(10,6,30,0.78) 54%, rgba(6,4,20,0.45) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl shadow-[0_16px_42px_rgba(124,58,237,0.45)] sm:h-36 sm:w-36">
                <Image
                  unoptimized
                  src="/moonwave/assets/cover.png"
                  alt="BECALIVE Cover"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>

              <div className="max-w-xl space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-cyan-300">
                  <Disc3 className="h-3.5 w-3.5" />
                  <span>FLAGSHIP ALBUM · MOONWAVE</span>
                </div>
                <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                  BECALIVE — The Album
                </h1>
                <p className="text-xs leading-relaxed text-violet-100/80 sm:text-sm">
                  One creation — <span className="font-bold text-white">BECALIVE</span> by{" "}
                  <span className="font-semibold text-cyan-200">Moon Gupta</span> —
                  experienced across eight distinct sonic dimensions and cosmic editions.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (!becaliveSong) {
                        void togglePlay();
                      } else if (currentSong?.id === becaliveSong.id) {
                        void togglePlay();
                      } else {
                        void playSong(becaliveSong);
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#6366f1] to-[#22d3ee] px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_10px_28px_rgba(124,58,237,0.5)] transition hover:scale-[1.02]"
                  >
                    {isFeaturedPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 fill-current" />
                        <span>Pause Album</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Play BECALIVE</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="/now-playing"
                    prefetch
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-4 py-2.5 text-xs font-semibold text-white/90 backdrop-blur-md transition hover:bg-violet-500/35 hover:text-cyan-200"
                  >
                    <span>Open Planet Stage</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="relative z-10 flex flex-wrap gap-2 lg:max-w-[260px] lg:justify-end">
              {(
                [
                  { id: "all", label: "All Editions (8)" },
                  { id: "core", label: "Core & Signature" },
                  { id: "spatial", label: "Spatial & Ambient" },
                  { id: "performance", label: "Live & Vocal" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] text-white shadow-[0_6px_20px_rgba(124,58,237,0.45)]"
                        : "bg-white/[0.06] text-violet-200/75 hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Album & Dimension Cards Grid (Borderless, Filled with Fitted Artwork) */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-violet-400" />
                <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                  BECALIVE Dimension Editions
                </h2>
              </div>
              <Link
                href="/explore"
                prefetch
                className="inline-flex items-center gap-1 text-xs font-semibold text-violet-200/80 transition hover:text-cyan-200"
              >
                <span>Explore Universe</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredEditions.map((item) => {
                const isActive = becaliveExperience.id === item.mode;
                const isEditionPlaying =
                  isActive &&
                  isPlaying &&
                  becaliveSong &&
                  currentSong?.id === becaliveSong.id;

                return (
                  <div
                    key={item.id}
                    onClick={() => handlePlayEdition(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handlePlayEdition(item);
                      }
                    }}
                    className={`group relative flex h-[210px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-[#08051c] p-5 transition duration-300 hover:-translate-y-1 ${
                      isActive
                        ? "shadow-[0_20px_50px_rgba(34,211,238,0.34),0_0_36px_rgba(139,92,246,0.42)]"
                        : "shadow-[0_16px_42px_rgba(0,0,0,0.58)] hover:shadow-[0_22px_52px_rgba(124,58,237,0.35)]"
                    }`}
                  >
                    <Image
                      unoptimized
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="pointer-events-none object-cover object-center opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.46) 0%, rgba(6,4,20,0.44) 48%, rgba(4,3,15,0.93) 100%)",
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-violet-100/90 backdrop-blur-md">
                        {isActive ? "ACTIVE · " + item.code : `${item.code} · ${item.year}`}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-white backdrop-blur-md transition group-hover:scale-105 ${
                          isActive
                            ? "bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
                            : "bg-black/50 group-hover:bg-violet-600"
                        }`}
                      >
                        {isEditionPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                        )}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-base font-extrabold leading-snug text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs italic text-violet-100/80 drop-shadow">
                        {item.subtitle}
                      </p>
                      <p className="mt-1 text-[10.5px] font-semibold text-cyan-200/80">
                        {item.artist}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Catalogue Tracklist Rows (Borderless Cosmic Glass) */}
          {songs.length > 0 && (
            <section className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    Album &amp; Catalogue Transmissions
                  </h2>
                  <p className="text-xs text-violet-200/65">
                    Select any track to play seamlessly across MoonWave
                  </p>
                </div>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-violet-200/80">
                  {songs.length} Tracks
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {songs.map((song, idx) => {
                  const active = currentSong?.id === song.id;
                  const liked = isFavorite(song.id);
                  return (
                    <div
                      key={song.id}
                      onClick={() => void playSong(song)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          void playSong(song);
                        }
                      }}
                      className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-[#09061d]/85 p-3 backdrop-blur-xl transition hover:bg-[#130e36] ${
                        active
                          ? "shadow-[0_0_26px_rgba(139,92,246,0.36)]"
                          : "shadow-[0_10px_24px_rgba(0,0,0,0.4)]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="w-5 shrink-0 text-center text-xs font-bold text-violet-200/60">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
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
                            fill={liked ? "#22d3ee" : "none"}
                            color={liked ? "#22d3ee" : "currentColor"}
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
