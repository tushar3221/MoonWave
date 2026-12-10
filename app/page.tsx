"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  Pause,
  Play,
  Search,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "./components/search/SearchProvider";
import { usePlayer } from "./context/AudioProvider";
import type { BecalveExperienceId } from "./player/sonicEngine";

interface HomeExperienceItem {
  num: string;
  mode: BecalveExperienceId;
  title: string;
  subtitle: string;
  art: string;
  accentGlow: string;
}

const EIGHT_EXPERIENCES: HomeExperienceItem[] = [
  {
    num: "01",
    mode: "original",
    title: "Original",
    subtitle: "Pure Studio",
    art: "/moonwave/assets/modes/mode-01.png",
    accentGlow: "shadow-[0_14px_38px_rgba(139,92,246,0.34)]",
  },
  {
    num: "02",
    mode: "spatial-8d",
    title: "Spatial 8D",
    subtitle: "Immersive 360°",
    art: "/moonwave/assets/modes/mode-02.png",
    accentGlow: "shadow-[0_14px_34px_rgba(56,189,248,0.22)]",
  },
  {
    num: "03",
    mode: "instrumental",
    title: "Instrumental",
    subtitle: "Pure Harmony",
    art: "/moonwave/assets/modes/mode-03.png",
    accentGlow: "shadow-[0_14px_38px_rgba(34,211,238,0.30)]",
  },
  {
    num: "04",
    mode: "live",
    title: "Live",
    subtitle: "On Stage",
    art: "/moonwave/assets/modes/mode-04.png",
    accentGlow: "shadow-[0_14px_34px_rgba(244,114,182,0.22)]",
  },
  {
    num: "05",
    mode: "remix",
    title: "Remix",
    subtitle: "Reimagined",
    art: "/moonwave/assets/modes/mode-05.png",
    accentGlow: "shadow-[0_14px_34px_rgba(168,85,247,0.24)]",
  },
  {
    num: "06",
    mode: "vocal",
    title: "Vocal",
    subtitle: "Pure Voice",
    art: "/moonwave/assets/modes/mode-06.png",
    accentGlow: "shadow-[0_14px_34px_rgba(232,121,249,0.22)]",
  },
  {
    num: "07",
    mode: "atmospheric",
    title: "Atmospheric",
    subtitle: "Ambient Drift",
    art: "/moonwave/assets/modes/mode-07.png",
    accentGlow: "shadow-[0_14px_34px_rgba(59,130,246,0.24)]",
  },
  {
    num: "08",
    mode: "moonwave-signature",
    title: "Signature",
    subtitle: "The Ultimate",
    art: "/moonwave/assets/modes/mode-08.png",
    accentGlow: "shadow-[0_14px_38px_rgba(139,92,246,0.32)]",
  },
];

export default function HomePage() {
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

  const handleTriggerExperience = (mode: BecalveExperienceId) => {
    selectBecalveExperience(mode);
    if (becaliveSong) {
      void playSong(becaliveSong);
    } else {
      void togglePlay();
    }
  };

  const handleHeroPlay = () => {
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

  const isHeroPlaying = Boolean(
    isPlaying && becaliveSong && currentSong?.id === becaliveSong.id
  );

  return (
    <div className="relative flex min-h-dvh w-full overflow-x-hidden bg-[#04030f] text-white">
      {/* Unified Cosmic Ambient Canvas */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: "url('/moonwave/assets/about-cosmic-bg.png')",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_14%,rgba(124,58,237,0.24),transparent_52%),radial-gradient(circle_at_82%_42%,rgba(6,182,212,0.16),transparent_55%),radial-gradient(circle_at_50%_92%,rgba(109,40,217,0.2),transparent_60%)]" />
        <div className="absolute inset-0 bg-[#04030f]/60" />
      </div>
{/* Full-Bleed Main Content (Zero Left/Right Gutter Gaps, Zero Card Outlines) */}
      <main className="relative z-10 min-w-0 flex-1 overflow-y-auto px-0 pb-36">
        <div className="w-full max-w-full">
          {/* Full-Bleed BECALIVE Hero Stage */}
          <section className="relative overflow-hidden px-5 pb-9 pt-4 sm:px-8 lg:px-10">
            <Image
              unoptimized
              src="/moonwave/assets/becalive-hero.png"
              alt="BECALIVE Cosmic Universe"
              fill
              priority
              sizes="100vw"
              className="pointer-events-none object-cover object-right opacity-90"
            />
            {/* Seamless Edge-to-Edge Vignette (No Box Border) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(4,3,15,0.94) 0%, rgba(7,5,24,0.72) 44%, rgba(6,4,20,0.22) 100%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  "linear-gradient(180deg, rgba(4,3,15,0) 0%, rgba(4,3,15,0.96) 100%)",
              }}
            />

            {/* Top Floating Search & Utility Bar */}
            <header className="relative z-20 flex items-center justify-between gap-4 pb-8 pt-1">
              <div className="hidden w-16 lg:block" />

              <button
                type="button"
                onClick={openSearch}
                className="flex h-10 w-full max-w-[460px] items-center justify-between rounded-full bg-[#0b0822]/75 px-4 text-left text-[12.5px] text-violet-200/75 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition hover:bg-[#130e38]/90 hover:text-white"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Search className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                  <span className="truncate">
                    Search the BECALIVE universe...
                  </span>
                </span>
                <kbd className="ml-2 shrink-0 rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold text-violet-200/85">
                  ⌘ K
                </kbd>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleTriggerExperience("spatial-8d")}
                  aria-label="Activate Spatial 8D"
                  title="Spatial 8D Mode"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0d0928]/80 text-violet-200/85 shadow-[0_6px_20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition hover:bg-cyan-500/25 hover:text-cyan-200"
                >
                  <Activity className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Command Palette"
                  title="Quick Actions"
                  className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0d0928]/80 text-violet-200/85 shadow-[0_6px_20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition hover:bg-violet-500/25 hover:text-white"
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

            {/* Hero Copy + Floating Now Trending Glass Pill */}
            <div className="relative z-10 flex flex-col justify-between gap-8 pt-2 lg:flex-row lg:items-end">
              <div className="max-w-xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.28em] text-cyan-200/90">
                  <span>THE BECALIVE UNIVERSE</span>
                </div>

                <h1 className="text-4xl font-black tracking-[0.14em] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[60px] lg:leading-none">
                  BECALIVE
                </h1>

                <div className="flex items-center gap-3 pt-0.5">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-violet-300/60" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-violet-100/85">
                    A MESSAGE FOR THE WORLD
                  </span>
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-300/60" />
                </div>

                <p className="max-w-md pt-1 text-sm leading-relaxed text-violet-100/85 sm:text-[15.5px]">
                  One creation. Eight experiences.
                  <br />
                  Unlimited emotions.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={handleHeroPlay}
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#6366f1] to-[#22d3ee] px-6 py-3 text-xs font-extrabold text-white shadow-[0_10px_32px_rgba(124,58,237,0.5)] transition hover:scale-[1.02] hover:brightness-110 sm:text-[13px]"
                  >
                    {isHeroPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 fill-current" />
                        <span>Pause Experience</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Explore Now</span>
                      </>
                    )}
                  </button>

                  <Link
                    href="/becalive"
                    prefetch
                    className="inline-flex items-center gap-2 rounded-full bg-[#120d32]/80 px-5 py-3 text-xs font-semibold text-white/95 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:bg-violet-600/35 hover:text-white sm:text-[13px]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Discover BECALIVE</span>
                  </Link>
                </div>
              </div>

              {/* Floating Borderless Now Trending Pill */}
              <div className="self-start lg:self-center">
                <div className="flex items-center gap-3.5 rounded-2xl bg-[#0b0824]/78 px-4 py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-[0_0_20px_rgba(244,114,182,0.35)]">
                    <Image
                      unoptimized
                      src="/moonwave/assets/cover.png"
                      alt="BECALIVE Cover"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-[116px]">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-300">
                      <Activity className="h-3 w-3" />
                      <span>Now Trending</span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold tracking-wide text-white">
                      BECALIVE
                    </p>
                    <p className="text-[11px] text-violet-200/75">Moon Gupta</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleHeroPlay}
                    aria-label={isHeroPlaying ? "Pause BECALIVE" : "Play BECALIVE"}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-white transition hover:scale-105 hover:bg-violet-500"
                  >
                    {isHeroPlaying ? (
                      <Pause className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Eight BECALIVE Experiences (Seamless Borderless Strip) */}
          <section className="space-y-4 px-5 pt-2 sm:px-8 lg:px-10">
            <div className="flex items-end justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-1 h-4 w-4 shrink-0 text-violet-400" />
                <div>
                  <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                    Eight BECALIVE Experiences
                  </h2>
                  <p className="text-xs text-violet-200/65">
                    Explore the many dimensions of BECALIVE
                  </p>
                </div>
              </div>

              <Link
                href="/explore"
                prefetch
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-violet-100/85 transition hover:bg-violet-500/25 hover:text-cyan-200"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
              {EIGHT_EXPERIENCES.map((item) => {
                const isActive = becaliveExperience.id === item.mode;
                const activeGlow = isActive
                  ? "ring-1 ring-cyan-300/75 shadow-[0_0_32px_rgba(34,211,238,0.38)]"
                  : `${item.accentGlow} hover:ring-1 hover:ring-violet-300/45`;

                return (
                  <div
                    key={item.num}
                    onClick={() => handleTriggerExperience(item.mode)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleTriggerExperience(item.mode);
                      }
                    }}
                    className={`group relative flex min-h-[148px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-[#09061d] p-3.5 transition duration-300 hover:-translate-y-1 ${activeGlow}`}
                  >
                    <Image
                      unoptimized
                      src={item.art}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1280px) 25vw, 12.5vw"
                      className="pointer-events-none object-cover object-center opacity-85 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(5,3,18,0.52) 0%, rgba(6,4,20,0.42) 45%, rgba(4,3,15,0.92) 100%)",
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-white/85">
                        {item.num}
                      </span>
                      {isActive && (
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

          {/* Lower Three Cosmic Feature Panels (Borderless, Crisp Artwork, Zero Bleed) */}
          <section className="grid grid-cols-1 gap-4 px-5 pt-6 sm:px-8 lg:grid-cols-3 lg:px-10">
            {/* Panel 1: Step Into The Planet Stage */}
            <div className="group relative flex min-h-[164px] items-center overflow-hidden rounded-[22px] bg-[#08051c] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-0.5">
              <Image
                unoptimized
                src="/moonwave/assets/modes/mode-02.png"
                alt="Step Into The Planet Stage"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="pointer-events-none object-cover object-left opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(6,4,22,0.22) 0%, rgba(7,5,24,0.86) 44%, rgba(5,3,18,0.97) 100%)",
                }}
              />
              <div className="relative z-10 ml-auto flex w-[62%] flex-col justify-between pl-2">
                <div>
                  <h3 className="text-[15.5px] font-extrabold leading-snug text-white">
                    Step Into
                    <br />
                    The Planet Stage
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-violet-200/75">
                    An interactive journey through the BECALIVE universe.
                  </p>
                </div>
                <div className="mt-3.5 flex justify-end">
                  <Link
                    href="/now-playing"
                    prefetch
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.09] px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-violet-500/45 hover:text-cyan-200"
                  >
                    <span>Enter Stage</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Panel 2: Feel the Music in Every Dimension */}
            <div className="group relative flex min-h-[164px] items-center overflow-hidden rounded-[22px] bg-[#08051c] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-0.5">
              <Image
                unoptimized
                src="/moonwave/assets/modes/mode-07.png"
                alt="Feel the Music in Every Dimension"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="pointer-events-none object-cover object-left opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(6,4,22,0.22) 0%, rgba(7,5,24,0.86) 44%, rgba(5,3,18,0.97) 100%)",
                }}
              />
              <div className="relative z-10 ml-auto flex w-[62%] flex-col justify-between pl-2">
                <div>
                  <h3 className="text-[15.5px] font-extrabold leading-snug text-white">
                    Feel the Music
                    <br />
                    in Every Dimension
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-violet-200/75">
                    Adaptive audio. Infinite emotions.
                  </p>
                </div>
                <div className="mt-3.5 flex justify-end">
                  <Link
                    href="/explore"
                    prefetch
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.09] px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-cyan-500/35 hover:text-cyan-200"
                  >
                    <span>Explore Features</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Panel 3: Our Message */}
            <div className="group relative flex min-h-[164px] items-center overflow-hidden rounded-[22px] bg-[#08051c] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-0.5">
              <Image
                unoptimized
                src="/moonwave/assets/modes/mode-05.png"
                alt="Our Message"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="pointer-events-none object-cover object-left opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(6,4,22,0.22) 0%, rgba(7,5,24,0.86) 44%, rgba(5,3,18,0.97) 100%)",
                }}
              />
              <div className="relative z-10 ml-auto flex w-[62%] flex-col justify-between pl-2">
                <div>
                  <h3 className="text-[15.5px] font-extrabold leading-snug text-white">
                    Our Message
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-violet-200/75">
                    For humanity. For a better tomorrow.
                  </p>
                </div>
                <div className="mt-3.5 flex justify-end">
                  <Link
                    href="/our-message"
                    prefetch
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.09] px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-violet-500/45 hover:text-cyan-200"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
</div>
  );
}
