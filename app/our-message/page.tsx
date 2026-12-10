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
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";

export default function OurMessagePage() {
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    isPlaying,
    togglePlay,
    playSong,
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

  const handleFeelMessage = () => {
    selectBecalveExperience("moonwave-signature");
    if (!becaliveSong) {
      void togglePlay();
      return;
    }
    if (currentSong?.id === becaliveSong.id) {
      if (!isPlaying) {
        void togglePlay();
      }
    } else {
      void playSong(becaliveSong);
    }
  };

  const isMessagePlaying = Boolean(
    isPlaying && becaliveSong && currentSong?.id === becaliveSong.id
  );

  return (
    <div className="relative flex min-h-dvh w-full overflow-x-hidden bg-[#04030e] text-white">
      {/* Open Full-Bleed Cosmic Horizon Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <Image
          unoptimized
          src="/moonwave/assets/our-message-bg.png"
          alt="We are Human. We are Alive."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(4,3,14,0.88) 0%, rgba(7,5,24,0.48) 50%, rgba(4,3,14,0.72) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(180deg, rgba(4,3,14,0) 0%, rgba(4,3,14,0.94) 100%)",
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
                onClick={() => {
                  selectBecalveExperience("spatial-8d");
                  if (becaliveSong) void playSong(becaliveSong);
                }}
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

        {/* Wide-Open Editorial Manifesto */}
        <section className="mx-auto grid w-full max-w-full items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-16">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-cyan-300">
              OUR MESSAGE
            </p>

            <h1 className="text-4xl font-black leading-[1.06] tracking-tight text-white drop-shadow-[0_8px_36px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[62px]">
              We are Human.
              <br />
              We are{" "}
              <span className="bg-gradient-to-r from-[#a78bfa] via-[#8b5cf6] to-[#38bdf8] bg-clip-text text-transparent">
                Alive.
              </span>
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-violet-100/88 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-base">
              In a world of machines and algorithms, BECALIVE reminds us of what
              truly matters — our humanity, our kindness, our connection.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleFeelMessage}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#22d3ee] via-[#38bdf8] to-[#818cf8] px-7 py-3.5 text-xs font-extrabold text-slate-950 shadow-[0_12px_36px_rgba(34,211,238,0.45)] transition hover:scale-[1.02] hover:brightness-110 sm:text-sm"
              >
                {isMessagePlaying ? (
                  <>
                    <Pause className="h-4 w-4 fill-current" />
                    <span>Playing the Message</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>Feel the Message</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:items-end lg:text-right">
            <blockquote className="space-y-2 text-base font-medium leading-relaxed text-white/95 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] sm:text-lg">
              <p>Let&apos;s choose kindness.</p>
              <p>Let&apos;s choose love.</p>
              <p>Let&apos;s choose to be human.</p>
              <footer className="pt-2 text-xs italic text-violet-200/85 sm:text-sm">
                — MoonWave
              </footer>
            </blockquote>
          </div>
        </section>

        <div className="h-2" />
      </main>
    </div>
  );
}
