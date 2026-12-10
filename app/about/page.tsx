"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  Search,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";

export default function AboutPage() {
  const { openSearch } = useSearchContext();
  const { songs, playSong, selectBecalveExperience } = usePlayer();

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

  const handleSpatialQuick = () => {
    selectBecalveExperience("spatial-8d");
    const target =
      songs.find(
        (s) =>
          s.id === "becalive" ||
          s.title?.toLowerCase().includes("becalive")
      ) ?? songs[0];
    if (target) void playSong(target);
  };

  return (
    <div className="relative flex min-h-dvh w-full overflow-x-hidden bg-[#050411] text-white">
      {/* Open Full-Bleed Cosmic Horizon Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <Image
          unoptimized
          src="/moonwave/assets/about-cosmic-bg.png"
          alt="MoonWave Cosmic Horizon"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(92deg, rgba(5,4,17,0.88) 0%, rgba(7,5,24,0.46) 48%, rgba(5,4,17,0.28) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,4,17,0) 0%, rgba(5,4,17,0.92) 100%)",
          }}
        />
      </div>

      {/* Full-Bleed Open Stage (Zero Left/Right Gutter Gaps, Zero Box Outlines) */}
      <main className="relative z-10 flex min-h-dvh min-w-0 flex-1 flex-col justify-between px-0 pb-36 pt-4">
        <div className="w-full max-w-full px-5 sm:px-8 lg:px-12">
          {/* Top Search & Utility Bar */}
          <header className="flex items-center justify-between gap-4">
            <div className="hidden w-12 sm:block" />

            <button
              type="button"
              onClick={openSearch}
              className="flex h-10 w-full max-w-[460px] items-center justify-between rounded-full bg-[#0b0822]/75 px-4 text-left text-[12.5px] text-violet-200/75 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition hover:bg-[#130e38]/90 hover:text-white"
            >
              <span className="flex items-center gap-2.5 truncate">
                <Search className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                <span className="truncate">Search songs, artists, albums...</span>
              </span>
              <kbd className="ml-2 shrink-0 rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold text-violet-200/85">
                ⌘ K
              </kbd>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleSpatialQuick}
                aria-label="Spatial 8D Mode"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0d0928]/80 text-violet-200/85 shadow-[0_6px_20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition hover:bg-cyan-500/25 hover:text-cyan-200"
              >
                <Activity className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={openSearch}
                aria-label="Quick Search"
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
        </div>

        {/* Open Editorial Manifesto & Cosmic Lockup */}
        <section className="mx-auto grid w-full max-w-full items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-16">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-violet-300/90">
              ABOUT MOONWAVE
            </p>

            <h1 className="text-3xl font-black leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_22px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-[52px]">
              The Vision Behind
              <br />
              BECALIVE &amp; MoonWave
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-violet-100/88 drop-shadow-[0_2px_14px_rgba(0,0,0,0.88)] sm:text-base">
              MoonWave is more than a platform — it&apos;s a movement. A universe
              where music connects hearts, inspires change and celebrates the
              human spirit.
            </p>

            <div className="pt-2">
              <Link
                href="/our-message"
                prefetch
                className="inline-flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7c3aed] via-[#8b5cf6] to-[#22d3ee] px-6 text-xs font-extrabold text-white shadow-[0_12px_34px_rgba(124,58,237,0.55)] transition hover:scale-[1.02] hover:brightness-110 sm:text-sm"
              >
                <span>Our Vision</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center pt-10 text-center lg:col-span-5 lg:pt-24">
            <h2 className="bg-gradient-to-r from-white via-violet-100 to-cyan-200 bg-clip-text text-2xl font-black uppercase tracking-[0.28em] text-transparent drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] sm:text-4xl">
              MOONWAVE
            </h2>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.36em] text-violet-200/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-xs">
              MUSIC BEYOND MUSIC
            </p>
          </div>
        </section>

        {/* Open Horizon Footer Tagline */}
        <footer className="w-full px-5 text-center sm:px-8 lg:px-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-violet-200/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-xs">
            BECALIVE &bull; FOR HUMANITY &bull; FOREVER
          </p>
        </footer>
      </main>
    </div>
  );
}
