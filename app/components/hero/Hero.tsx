"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play, Radio } from "lucide-react";
import { usePlayer } from "@/app/context/AudioProvider";

const BARS = [12, 22, 32, 18, 40, 28, 46, 36, 24, 38, 26, 16, 22, 12];

export default function Hero() {
  const { songs, currentSong, isPlaying, togglePlay, playSong, nextSong, previousSong } = usePlayer();
  const [step, setStep] = useState(0);

  const list = songs ?? [];
  const active =
    currentSong ??
    list.find((s) => s.title.toLowerCase().includes("moonlight")) ??
    list[0];
  if (!active) return null;

  const title = currentSong ? currentSong.title : "Moonlight Dreams";
  const artist = currentSong ? currentSong.artist : "Moon Gupta";
  const total = Math.max(list.length, 6);
  const idx = currentSong
    ? Math.max(0, list.findIndex((s) => s.id === currentSong.id))
    : step % total;
  const playingNow = currentSong?.id === active.id ? isPlaying : isPlaying;

  const handlePrev = () => {
    setStep((prev) => (prev - 1 + total) % total);
    previousSong();
  };

  const handleNext = () => {
    setStep((prev) => (prev + 1) % total);
    nextSong();
  };

  return (
    <section className="relative isolate overflow-hidden rounded-[26px] border-violet-400/25 bg-[#070415] shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(circle at 68% 24%, rgba(192, 132, 252, 0.42), transparent 44%),
            radial-gradient(circle at 82% 72%, rgba(6, 182, 212, 0.28), transparent 46%),
            linear-gradient(110deg, #060412 0%, #140830 48%, #220b4c 78%, #09061a 100%)
          `,
        }}
      />

      <div
        className="pointer-events-none absolute right-[18%] -top-10 -z-10 h-[260px] w-[260px] rounded-full sm:h-[300px] sm:w-[300px]"
        style={{
          background:
            "radial-gradient(circle at 36% 32%, #ffffff 0%, #e9d5ff 26%, #9333ea 64%, #3b0764 100%)",
          boxShadow: "0 0 110px rgba(168, 85, 247, 0.55)",
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-[#05030e] via-[#13072e]/75 to-transparent" />

      <div className="flex min-h-[290px] flex-col justify-between gap-6 p-5 sm:p-7 lg:min-h-[320px] lg:flex-row lg:items-center lg:px-9 lg:py-7">
        <div className="min-w-0 max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border-violet-300/35 bg-violet-600/30 px-3.5 py-1 text-[11px] font-semibold text-violet-100 backdrop-blur-md">
            <Radio size={12} className="text-cyan-300" /> Now Playing
          </span>
          <h1 className="mt-3 truncate text-4xl font-black italic tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-1.5 text-sm font-bold text-violet-200">{artist} ✓</p>
          <p className="mt-1.5 text-xs text-white/75 sm:text-sm">Let the music take you beyond...</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => (currentSong?.id === active.id ? void togglePlay() : playSong(active))}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] px-6 text-xs font-bold text-white shadow-[0_0_26px_rgba(139,92,246,0.55)] transition hover:brightness-110 sm:text-sm"
            >
              {playingNow ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
              {playingNow ? "Pause" : "Play Now"}
            </button>
            <Link
              href="/album"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-black/35 px-5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-cyan-300/45 sm:text-sm"
            >
              Explore Album &gt;
            </Link>
            <div className="ml-1 hidden items-end gap-[3px] sm:flex" aria-hidden="true">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className="w-[3px] rounded-full bg-gradient-to-t from-[#8B5CF6] to-[#06B6D4]"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-row items-center justify-between gap-4 lg:flex-col lg:items-end lg:self-stretch">
          <div className="rounded-2xl bg-black/35 px-4 py-2.5 text-right backdrop-blur-xl">
            <div className="text-lg font-black tracking-[0.26em] text-white">MOONWAVE</div>
            <div className="text-[8px] font-bold uppercase tracking-[0.34em] text-cyan-200/80">
              MUSIC BEYOND MUSIC
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-white/75">
              {Math.min(total, idx + 1)} / {total}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous track"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white transition hover:border-violet-300/50"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next track"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white transition hover:border-cyan-300/50"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
