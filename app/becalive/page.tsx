"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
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
import BecaliveExperienceSelector from "../components/player/BecaliveExperienceSelector";
import type { BecalveExperienceId } from "../player/sonicEngine";


export default function BecalveUniversePage() {
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    isPlaying,
    togglePlay,
    playSong,
    becaliveExperience,
    selectBecalveExperience,
  } = usePlayer();

  const [statusNote, setStatusNote] = useState<string | null>(null);

  const becaliveSong = useMemo(() => {
    return (
      songs.find((s) => s.id === "becalive") ?? null
    );
  }, [songs, currentSong]);

  const activeSong = currentSong || becaliveSong;

  const notify = (text: string) => {
    setStatusNote(text);
    window.clearTimeout((window as unknown as { __mwBecTimer?: number }).__mwBecTimer);
    (window as unknown as { __mwBecTimer?: number }).__mwBecTimer = window.setTimeout(
      () => setStatusNote(null),
      2200
    );
  };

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

  const handlePlayBecalve = () => {
    if (!becaliveSong) {
      void togglePlay();
      return;
    }
    if (activeSong?.id === becaliveSong.id) {
      void togglePlay();
    } else {
      void playSong(becaliveSong);
    }
  };


  const isBecalvePlaying = Boolean(
    isPlaying && becaliveSong && activeSong?.id === becaliveSong.id
  );

  return (
    <div className="relative flex min-h-dvh w-full max-w-full overflow-x-hidden bg-[#050412] text-white">
      {/* Full-Bleed Cosmic Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <Image
          unoptimized
          src="/moonwave/assets/becalive-hero.png"
          alt="BECALIVE Universe Backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,4,18,0.62) 0%, rgba(8,5,24,0.72) 55%, rgba(4,3,13,0.95) 100%)",
          }}
        />
      </div>

      {/* Full-Bleed Open Stage (Zero Box Linings, Zero Side Gaps) */}
      <main className="relative z-10 flex min-h-dvh min-w-0 flex-1 flex-col justify-between px-0 pb-36 pt-4">
        <div className="w-full max-w-full px-5 sm:px-8 lg:px-10">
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
                onClick={() => { selectBecalveExperience("spatial-8d"); if (currentSong?.id !== "becalive") { const song = songs.find((item) => item.id === "becalive"); if (song) void playSong(song); } }}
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
                href="/now-playing"
                prefetch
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

          {/* Open Flagship BECALIVE Hero */}
          <section className="mt-8 grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12">
            <div className="mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-[360px]">
              <div className="relative aspect-square w-full overflow-hidden rounded-[28px] shadow-[0_24px_72px_rgba(124,58,237,0.42),0_0_54px_rgba(34,211,238,0.18)]">
                <Image
                  unoptimized
                  src="/moonwave/assets/cover.png"
                  alt="BECALIVE — A Creation for Humanity"
                  fill
                  priority
                  sizes="360px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-violet-300">
                  FLAGSHIP CREATION
                </span>
                {statusNote && (
                  <span className="rounded-full bg-cyan-400/18 px-3 py-1 text-[11px] font-bold text-cyan-200">
                    {statusNote}
                  </span>
                )}
              </div>

              <h1 className="bg-gradient-to-r from-[#c4b5fd] via-[#a78bfa] to-[#38bdf8] bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl lg:text-[58px]">
                BECALIVE
              </h1>

              <p className="text-lg font-bold text-white/95 sm:text-xl">
                A Creation for Humanity
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-violet-100/80 sm:text-base">
                A musical message that transcends boundaries, uniting hearts,
                inspiring kindness and reminding us — we are human.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={handlePlayBecalve}
                  className="inline-flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7c3aed] via-[#8b5cf6] to-[#22d3ee] px-6 text-xs font-extrabold text-white shadow-[0_12px_32px_rgba(124,58,237,0.5)] transition hover:scale-[1.02] hover:brightness-110 sm:text-sm"
                >
                  {isBecalvePlaying ? (
                    <>
                      <Pause className="h-4 w-4 fill-current" />
                      <span>Pause BECALIVE</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Play BECALIVE</span>
                    </>
                  )}
                </button>

                <Link
                  href="/now-playing"
                  prefetch
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#120d2e]/85 px-5 text-xs font-bold text-violet-100 shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-xl transition hover:bg-violet-500/25 hover:text-cyan-200 sm:text-sm"
                >
                  <span>Explore All Modes</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Open Eight Ways to Experience BECALIVE */}
          <section className="mt-10 pt-2">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                Eight Ways to Experience BECALIVE
              </h2>
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-cyan-300/85">
                {becaliveExperience.shortLabel}
              </span>
            </div>

            <BecaliveExperienceSelector variant="grid" />
          </section>
        </div>
      </main>
    </div>
  );
}
