"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  Check,
  Heart,
  Pause,
  Play,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { useLibrary } from "../context/LibraryProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";

interface ArtistPillar {
  title: string;
  tag: string;
  copy: string;
  image: string;
  mode: BecalveExperienceId;
}

const ARTIST_PILLARS: ArtistPillar[] = [
  {
    title: "Sound",
    tag: "ARCHITECTURAL PRECISION",
    copy: "Sculpted low-end warmth, spatial depth, and living studio dynamics.",
    image: "/moonwave/assets/modes/mode-02.png",
    mode: "spatial-8d",
  },
  {
    title: "Emotion",
    tag: "HUMAN RESONANCE",
    copy: "Every note is written to be felt—bridging intimacy, awe, and stillness.",
    image: "/moonwave/assets/modes/mode-06.png",
    mode: "vocal",
  },
  {
    title: "Vision",
    tag: "COSMIC HORIZON",
    copy: "One creation reimagined across eight worlds without losing its soul.",
    image: "/moonwave/assets/modes/mode-08.png",
    mode: "moonwave-signature",
  },
  {
    title: "Humanity",
    tag: "A MESSAGE FOR THE WORLD",
    copy: "A reminder of kindness, connection, and being alive together.",
    image: "/moonwave/assets/modes/mode-07.png",
    mode: "atmospheric",
  },
];

interface ArtistExperienceItem {
  num: string;
  mode: BecalveExperienceId;
  title: string;
  subtitle: string;
  image: string;
}

const ARTIST_MODES: ArtistExperienceItem[] = [
  {
    num: "01",
    mode: "original",
    title: "Original",
    subtitle: "Pure Studio",
    image: "/moonwave/assets/modes/mode-01.png",
  },
  {
    num: "02",
    mode: "spatial-8d",
    title: "Spatial 8D",
    subtitle: "Immersive 360°",
    image: "/moonwave/assets/modes/mode-02.png",
  },
  {
    num: "03",
    mode: "instrumental",
    title: "Instrumental",
    subtitle: "Orchestral",
    image: "/moonwave/assets/modes/mode-03.png",
  },
  {
    num: "04",
    mode: "live",
    title: "Live",
    subtitle: "Stage Energy",
    image: "/moonwave/assets/modes/mode-04.png",
  },
  {
    num: "05",
    mode: "remix",
    title: "Remix",
    subtitle: "Elevated Pulse",
    image: "/moonwave/assets/modes/mode-05.png",
  },
  {
    num: "06",
    mode: "vocal",
    title: "Vocal",
    subtitle: "Heart & Soul",
    image: "/moonwave/assets/modes/mode-06.png",
  },
  {
    num: "07",
    mode: "atmospheric",
    title: "Atmospheric",
    subtitle: "Ambient Drift",
    image: "/moonwave/assets/modes/mode-07.png",
  },
  {
    num: "08",
    mode: "moonwave-signature",
    title: "Signature",
    subtitle: "Exclusive Edition",
    image: "/moonwave/assets/modes/mode-08.png",
  },
];

export default function ArtistPage() {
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

  const [following, setFollowing] = useState(true);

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

  const handlePlayArtist = () => {
    if (!becaliveSong) {
      void togglePlay();
      return;
    }
    if (currentSong?.id === becaliveSong.id) {
      void togglePlay();
    } else {
      void playSong(becaliveSong);
    }
  };

  const handleSelectMode = (mode: BecalveExperienceId) => {
    selectBecalveExperience(mode);
    if (becaliveSong) {
      void playSong(becaliveSong);
    } else {
      void togglePlay();
    }
  };

  const isArtistPlaying = Boolean(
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_16%,rgba(124,58,237,0.25),transparent_54%),radial-gradient(circle_at_82%_68%,rgba(6,182,212,0.16),transparent_56%)]" />
        <div className="absolute inset-0 bg-[#04030f]/60" />
      </div>

      {/* Full-Bleed Main Content (Zero Left/Right Gutter Gaps, Zero Box Outlines) */}
      <main className="relative z-10 min-w-0 flex-1 overflow-y-auto px-0 pb-36">
        <div className="w-full max-w-full">
          {/* Full-Bleed Luxury Artist Hero */}
          <section className="relative overflow-hidden px-4 pb-10 pt-4 sm:px-6 lg:px-8">
            <Image
              unoptimized
              src="/moonwave/assets/becalive-hero.png"
              alt="MOON — Moon Gupta Cosmic Stage"
              fill
              priority
              sizes="100vw"
              className="pointer-events-none object-cover object-right opacity-85"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(4,3,15,0.95) 0%, rgba(7,5,24,0.76) 48%, rgba(5,3,18,0.28) 100%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  "linear-gradient(180deg, rgba(4,3,15,0) 0%, rgba(4,3,15,0.96) 100%)",
              }}
            />

            {/* Top Search & Utility Bar */}
            <header className="relative z-20 flex items-center justify-between gap-4 pb-8 pt-1">
              <div className="hidden w-12 sm:block" />

              <button
                type="button"
                onClick={openSearch}
                className="flex h-10 w-full max-w-[460px] items-center justify-between rounded-full bg-[#0b0822]/80 px-4 text-left text-[12.5px] text-violet-200/75 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition hover:bg-[#130e38]/90 hover:text-white"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Search className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                  <span className="truncate">Search Moon Gupta, BECALIVE, modes...</span>
                </span>
                <kbd className="ml-2 shrink-0 rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold text-violet-200/85">
                  ⌘ K
                </kbd>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectMode("spatial-8d")}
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
                    alt="Moon Gupta"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </Link>
              </div>
            </header>

            {/* Artist Identity & Luxury Controls */}
            <div className="relative z-10 flex flex-col justify-between gap-8 pt-2 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3.5">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>ARTIST · CREATOR · MOON GUPTA</span>
                </div>

                <h1 className="text-4xl font-black tracking-[0.22em] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[62px] lg:leading-none">
                  M O O N
                </h1>

                <p className="text-sm italic text-violet-200/85 sm:text-base">
                  Music beyond music — one heartbeat across space and sound.
                </p>

                <p className="max-w-xl text-xs leading-relaxed text-violet-100/80 sm:text-sm">
                  Creator of <span className="font-bold text-white">BECALIVE</span> and
                  founder of the <span className="font-semibold text-cyan-200">MoonWave</span>{" "}
                  universe — crafting immersive sonic worlds that celebrate human emotion,
                  kindness, and presence.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handlePlayArtist}
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#6366f1] to-[#22d3ee] px-6 py-3 text-xs font-extrabold text-white shadow-[0_10px_32px_rgba(124,58,237,0.5)] transition hover:scale-[1.02] hover:brightness-110 sm:text-[13px]"
                  >
                    {isArtistPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 fill-current" />
                        <span>Pause BECALIVE</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Play BECALIVE</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setFollowing((prev) => !prev)}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold backdrop-blur-xl transition sm:text-[13px] ${
                      following
                        ? "bg-violet-600/35 text-cyan-200 shadow-[0_8px_24px_rgba(139,92,246,0.3)]"
                        : "bg-white/[0.08] text-white/90 hover:bg-white/15"
                    }`}
                  >
                    {following ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Following Artist</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Follow Artist</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="/our-message"
                    prefetch
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-4 py-3 text-xs font-semibold text-violet-100/85 backdrop-blur-md transition hover:bg-white/12 hover:text-white"
                  >
                    <span>Our Message</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Luxury Featured Artist Portrait Card (Borderless) */}
              <div className="flex items-center gap-4 self-start rounded-[22px] bg-[#0a0722]/82 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl lg:self-center">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl shadow-[0_12px_30px_rgba(139,92,246,0.45)]">
                  <Image
                    unoptimized
                    src="/moonwave/assets/cover.png"
                    alt="BECALIVE by Moon Gupta"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-[160px] space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-cyan-300">
                    SIGNATURE CREATION
                  </p>
                  <p className="text-sm font-black text-white">BECALIVE</p>
                  <p className="text-xs text-violet-200/75">
                    8 Dimensions · 1 Message
                  </p>
                  <Link
                    href="/now-playing"
                    prefetch
                    className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-semibold text-cyan-200 hover:underline"
                  >
                    <span>Enter Planet Stage</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Four Luxury Creative Pillars (Sound, Emotion, Vision, Humanity) */}
          <section className="space-y-4 px-4 pt-2 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.25em] text-cyan-300/90">
                  THE PHILOSOPHY OF MOON
                </p>
                <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  Four Pillars Behind Every Transmission
                </h2>
              </div>
              <Link
                href="/explore"
                prefetch
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-violet-100/85 transition hover:bg-violet-500/25 hover:text-cyan-200"
              >
                <span>Explore Modes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {ARTIST_PILLARS.map((pillar) => {
                const active = becaliveExperience.id === pillar.mode;
                return (
                  <div
                    key={pillar.title}
                    onClick={() => handleSelectMode(pillar.mode)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectMode(pillar.mode);
                      }
                    }}
                    className={`group relative flex min-h-[210px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-[#08051c] p-5 transition duration-300 hover:-translate-y-1 ${
                      active
                        ? "shadow-[0_20px_50px_rgba(34,211,238,0.34),0_0_34px_rgba(139,92,246,0.4)]"
                        : "shadow-[0_16px_42px_rgba(0,0,0,0.58)] hover:shadow-[0_22px_50px_rgba(124,58,237,0.34)]"
                    }`}
                  >
                    <Image
                      unoptimized
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="pointer-events-none object-cover object-center opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-95"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.52) 0%, rgba(6,4,22,0.58) 48%, rgba(4,3,15,0.95) 100%)",
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.18em] text-cyan-200 backdrop-blur-md">
                        {pillar.tag}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition group-hover:bg-violet-500">
                        <Play className="ml-0.5 h-3 w-3 fill-current" />
                      </span>
                    </div>

                    <div className="relative z-10 pt-8">
                      <h3 className="text-xl font-black tracking-tight text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-violet-100/80">
                        {pillar.copy}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Eight BECALIVE Interpretations Strip (Borderless, Filled with mode-01..08.png) */}
          <section className="space-y-4 px-4 pt-7 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  Eight BECALIVE Interpretations
                </h2>
                <p className="text-xs text-violet-200/65">
                  Every lens transforms the same core creation into a new emotional space
                </p>
              </div>
              <Link
                href="/becalive"
                prefetch
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-violet-100/85 transition hover:bg-violet-500/25 hover:text-cyan-200"
              >
                <span>Open BECALIVE Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
              {ARTIST_MODES.map((item) => {
                const isSelected = becaliveExperience.id === item.mode;
                return (
                  <div
                    key={item.num}
                    onClick={() => handleSelectMode(item.mode)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectMode(item.mode);
                      }
                    }}
                    className={`group relative flex min-h-[152px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-[#08051c] p-3.5 transition duration-300 hover:-translate-y-1 ${
                      isSelected
                        ? "shadow-[0_18px_44px_rgba(34,211,238,0.34),0_0_28px_rgba(139,92,246,0.4)]"
                        : "shadow-[0_14px_34px_rgba(0,0,0,0.55)] hover:shadow-[0_18px_42px_rgba(124,58,237,0.32)]"
                    }`}
                  >
                    <Image
                      unoptimized
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1280px) 25vw, 12.5vw"
                      className="pointer-events-none object-cover object-center opacity-85 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.48) 0%, rgba(6,4,20,0.42) 48%, rgba(4,3,15,0.93) 100%)",
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-white/85">
                        {item.num}
                      </span>
                      {isSelected && (
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]" />
                      )}
                    </div>

                    <div className="relative z-10 mt-6 flex items-end justify-between gap-1.5">
                      <div className="min-w-0">
                        <p className="text-[13px] font-extrabold leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[10.5px] font-medium leading-tight text-violet-200/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/14 text-white backdrop-blur-md transition group-hover:scale-105 group-hover:bg-violet-500">
                        <Play className="ml-0.5 h-3 w-3 fill-current" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Popular Transmissions (Borderless Cosmic Glass Rows) */}
          {songs.length > 0 && (
            <section className="space-y-3 px-4 pt-7 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold tracking-tight text-white">
                    Popular From MOON
                  </h2>
                  <p className="text-xs text-violet-200/65">
                    Signature releases and transmissions curated in MoonWave
                  </p>
                </div>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-violet-200/80">
                  {songs.length} Releases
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
