"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  ListMusic,
  Pause,
  Play,
  Search,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { usePlaylists } from "../context/PlaylistProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";

type FilterCategory = "All" | "Mood" | "Activity" | "Genre" | "Theme";

const FILTER_TABS: FilterCategory[] = [
  "All",
  "Mood",
  "Activity",
  "Genre",
  "Theme",
];

interface LuxuryPlaylistCard {
  id: string;
  title: string;
  subtitle: string;
  tracksLabel: string;
  category: Exclude<FilterCategory, "All">;
  mode: BecalveExperienceId;
  image: string;
  href: string;
}

const FEATURED_PLAYLISTS: LuxuryPlaylistCard[] = [
  {
    id: "deep-focus",
    title: "Deep Focus",
    subtitle: "Clear horizon · Unbroken flow",
    tracksLabel: "50 tracks",
    category: "Activity",
    mode: "instrumental",
    image: "/moonwave/assets/modes/mode-03.png",
    href: "/playlists/cinematic",
  },
  {
    id: "midnight-drive",
    title: "Midnight Drive",
    subtitle: "Neon orbit · After-dark pulse",
    tracksLabel: "42 tracks",
    category: "Activity",
    mode: "remix",
    image: "/moonwave/assets/modes/mode-05.png",
    href: "/playlists/late-night-drive",
  },
  {
    id: "the-feeling",
    title: "The Feeling",
    subtitle: "Human warmth · Emotional resonance",
    tracksLabel: "38 tracks",
    category: "Mood",
    mode: "vocal",
    image: "/moonwave/assets/modes/mode-06.png",
    href: "/playlists/daily-mix",
  },
  {
    id: "beyond-reality",
    title: "Beyond Reality",
    subtitle: "360° soundfield · Cosmic depth",
    tracksLabel: "46 tracks",
    category: "Theme",
    mode: "spatial-8d",
    image: "/moonwave/assets/modes/mode-02.png",
    href: "/playlists/top-hits",
  },
  {
    id: "pure-energy",
    title: "Pure Energy",
    subtitle: "Live stage · Luminous momentum",
    tracksLabel: "40 tracks",
    category: "Genre",
    mode: "live",
    image: "/moonwave/assets/modes/mode-04.png",
    href: "/playlists/top-hits",
  },
  {
    id: "slow-moments",
    title: "Slow Moments",
    subtitle: "Ambient drift · Stillness & light",
    tracksLabel: "33 tracks",
    category: "Mood",
    mode: "atmospheric",
    image: "/moonwave/assets/modes/mode-07.png",
    href: "/playlists/daily-mix",
  },
  {
    id: "becalive-studio-vault",
    title: "BECALIVE Studio Vault",
    subtitle: "Pure studio reference · Core pulse",
    tracksLabel: "24 tracks",
    category: "Genre",
    mode: "original",
    image: "/moonwave/assets/modes/mode-01.png",
    href: "/becalive",
  },
  {
    id: "moonwave-signature-suite",
    title: "MoonWave Signature Suite",
    subtitle: "Flagship violet & cyan curve",
    tracksLabel: "28 tracks",
    category: "Theme",
    mode: "moonwave-signature",
    image: "/moonwave/assets/modes/mode-08.png",
    href: "/now-playing",
  },
];

export default function PlaylistsPage() {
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
  const { playlists: userPlaylists } = usePlaylists();

  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>("All");
  const [showAll, setShowAll] = useState(false);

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

  const visiblePlaylists = useMemo(() => {
    const base =
      selectedFilter === "All"
        ? FEATURED_PLAYLISTS
        : FEATURED_PLAYLISTS.filter((item) => item.category === selectedFilter);
    return showAll ? base : base.slice(0, 6);
  }, [selectedFilter, showAll]);

  const handlePlayPlaylistCard = (card: LuxuryPlaylistCard) => {
    selectBecalveExperience(card.mode);
    if (!becaliveSong) {
      void togglePlay();
      return;
    }
    if (
      currentSong?.id === becaliveSong.id &&
      becaliveExperience.id === card.mode
    ) {
      void togglePlay();
    } else {
      void playSong(becaliveSong);
    }
  };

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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_16%,rgba(124,58,237,0.24),transparent_54%),radial-gradient(circle_at_84%_74%,rgba(6,182,212,0.16),transparent_56%)]" />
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
                <span className="truncate">Search playlists, moods, journeys...</span>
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
                aria-label="Spatial 8D Mode"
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

          {/* Luxury Header & Filter Pills */}
          <section className="space-y-4 pt-1">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-1 inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>CURATED SONIC JOURNEYS</span>
                </div>
                <h1 className="text-3xl font-black tracking-tight text-white sm:text-[40px]">
                  Discover Playlists
                </h1>
                <p className="mt-1 text-sm font-semibold text-violet-100/90">
                  Curated Sounds. Extraordinary Experiences.
                </p>
                <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-violet-200/65 sm:text-sm">
                  Explore collections crafted for every feeling, every journey, and
                  every moment across the MoonWave universe.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {FILTER_TABS.map((tab) => {
                const active = selectedFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedFilter(tab)}
                    className={`h-9 rounded-full px-5 text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[#8b5cf6] via-[#6366f1] to-[#22d3ee] text-white shadow-[0_8px_24px_rgba(124,58,237,0.5)]"
                        : "bg-[#0e0a2a]/80 text-violet-200/75 hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Featured Playlists Grid (Borderless, Filled with Fitted Cosmic Artwork) */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                Featured Playlists
              </h2>
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-violet-100/85 transition hover:bg-violet-500/25 hover:text-cyan-200"
              >
                <span>{showAll ? "Show Featured (6)" : "View All"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePlaylists.map((card) => {
                const isCardActive =
                  becaliveExperience.id === card.mode &&
                  isPlaying &&
                  becaliveSong &&
                  currentSong?.id === becaliveSong.id;

                return (
                  <div
                    key={card.id}
                    className="group relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[22px] bg-[#08051c] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.62)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_58px_rgba(124,58,237,0.36)]"
                  >
                    <Image
                      unoptimized
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="pointer-events-none object-cover object-center opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(6,4,20,0.36) 0%, rgba(7,4,22,0.52) 52%, rgba(4,2,14,0.94) 100%)",
                      }}
                    />

                    <Link
                      href={card.href}
                      prefetch
                      aria-label={`Open ${card.title}`}
                      className="absolute inset-0 z-10"
                    />

                    <div className="relative z-20 flex items-center justify-between">
                      <span className="rounded-full bg-black/50 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200 backdrop-blur-md">
                        {card.category}
                      </span>
                      <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-semibold text-violet-100/85 backdrop-blur-md">
                        {card.tracksLabel}
                      </span>
                    </div>

                    <div className="relative z-20 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-black tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-xl">
                          {card.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs italic text-violet-100/80 drop-shadow">
                          {card.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handlePlayPlaylistCard(card);
                        }}
                        aria-label={
                          isCardActive ? `Pause ${card.title}` : `Play ${card.title}`
                        }
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#22d3ee] text-white shadow-[0_10px_26px_rgba(124,58,237,0.5)] transition hover:scale-105"
                      >
                        {isCardActive ? (
                          <Pause className="h-4 w-4 fill-current" />
                        ) : (
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Active & Custom Collections Strip (Borderless Cosmic Glass) */}
          {userPlaylists.length > 0 && (
            <section className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ListMusic className="h-4 w-4 text-cyan-300" />
                  <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    Your Active Collections
                  </h2>
                </div>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-violet-200/80">
                  {userPlaylists.length} Playlists
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {userPlaylists.map((pl, idx) => (
                  <Link
                    key={pl.id}
                    href={`/playlists/${encodeURIComponent(pl.id)}`}
                    prefetch
                    className="group relative flex h-[132px] flex-col justify-between overflow-hidden rounded-2xl bg-[#09061d] p-4 shadow-[0_14px_36px_rgba(0,0,0,0.5)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_46px_rgba(124,58,237,0.34)]"
                  >
                    <Image
                      unoptimized
                      src={`/moonwave/assets/modes/mode-${String((idx % 8) + 1).padStart(2, "0")}.png`}
                      alt={pl.title}
                      fill
                      sizes="25vw"
                      className="pointer-events-none object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.45) 0%, rgba(4,3,15,0.92) 100%)",
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-bold text-cyan-200">
                        {pl.songs.length} Tracks
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-white/75 transition group-hover:translate-x-0.5 group-hover:text-cyan-200" />
                    </div>
                    <div className="relative z-10">
                      <p className="truncate text-sm font-extrabold text-white">
                        {pl.title}
                      </p>
                      <p className="truncate text-[11px] text-violet-200/70">
                        {pl.creator || "MoonWave"}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
