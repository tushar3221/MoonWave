"use client";

import Image from "next/image";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Bell,
  Maximize2,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import CommandPalette from "@/app/components/command/CommandPalette";
import { useSearchContext } from "@/app/components/search/SearchProvider";
import { usePlayer } from "@/app/context/AudioProvider";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";

interface JourneyChapter {
  id: string;
  label: string;
  timeLabel: string;
  seconds: number;
  tagline: string;
  orbGradient: string;
  ringColor: string;
}

const CHAPTERS: JourneyChapter[] = [
  {
    id: "intro",
    label: "Intro",
    timeLabel: "0:00",
    seconds: 0,
    tagline: "Cosmic dawn awakens across the horizon.",
    orbGradient: "radial-gradient(circle at 35% 30%, #7dd3fc, #2563eb 65%, #090d24 100%)",
    ringColor: "rgba(56,189,248,0.65)",
  },
  {
    id: "atmosphere",
    label: "Atmosphere",
    timeLabel: "1:10",
    seconds: 70,
    tagline: "Weightless pads drift through violet stardust.",
    orbGradient: "radial-gradient(circle at 35% 30%, #f5d0fe, #c084fc 65%, #3b0764 100%)",
    ringColor: "rgba(232,121,249,0.65)",
  },
  {
    id: "groove",
    label: "Groove",
    timeLabel: "2:20",
    seconds: 140,
    tagline: "The rhythm ignites, the journey builds.",
    orbGradient: "radial-gradient(circle at 35% 30%, #f9a8d4, #db2777 65%, #311042 100%)",
    ringColor: "rgba(244,114,182,0.7)",
  },
  {
    id: "orbit",
    label: "Orbit",
    timeLabel: "3:30",
    seconds: 210,
    tagline: "Harmonics spiral across planetary rings.",
    orbGradient: "radial-gradient(circle at 35% 30%, #bae6fd, #38bdf8 65%, #1e1b4b 100%)",
    ringColor: "rgba(125,211,252,0.65)",
  },
  {
    id: "signature",
    label: "Signature",
    timeLabel: "4:40",
    seconds: 280,
    tagline: "BECALIVE reaches its luminous peak.",
    orbGradient: "radial-gradient(circle at 35% 30%, #67e8f9, #0891b2 65%, #082f49 100%)",
    ringColor: "rgba(34,211,238,0.7)",
  },
  {
    id: "outro",
    label: "Outro",
    timeLabel: "5:33",
    seconds: 333,
    tagline: "Echoes settle softly into the night sky.",
    orbGradient: "radial-gradient(circle at 35% 30%, #fde68a, #f97316 65%, #431407 100%)",
    ringColor: "rgba(251,146,60,0.65)",
  },
];

export default function SonicJourneyPage() {
  const { navigate } = useMoonWaveNavigation();
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    currentTime,
    isPlaying,
    playSong,
    togglePlay,
    seek,
  } = usePlayer();

  const [selectedId, setSelectedId] = useState<string>("groove");
  const [commandOpen, setCommandOpen] = useState(false);

  const becaliveSong = useMemo(() => {
    return (
      songs.find(
        (s) =>
          s.id === "becalive" ||
          s.title?.toLowerCase().includes("becalive")
      ) ??
      songs[0] ??
      null
    );
  }, [songs]);

  const activeSong = currentSong ?? becaliveSong;
  const activeChapter =
    CHAPTERS.find((c) => c.id === selectedId) ?? CHAPTERS[2];

  useEffect(() => {
    if (!isPlaying || currentTime <= 0) return;
    let current = CHAPTERS[0];
    for (const ch of CHAPTERS) {
      if (currentTime >= ch.seconds) {
        current = ch;
      }
    }
    // Preserve playback-driven selection; this effect synchronizes UI with audio time.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedId(current.id);
  }, [currentTime, isPlaying]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      } else if (event.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  const handleJumpToSection = () => {
    if (activeSong && currentSong?.id !== activeSong.id) {
      void playSong(activeSong);
    } else if (activeSong && !isPlaying) {
      void togglePlay();
    }
    seek(activeChapter.seconds);
  };

  return (
    <section className="relative isolate flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#040310] px-4 pb-36 pt-4 text-white sm:px-7">
      {/* Cosmic Mountain & Nebula Backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-20">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 34%, rgba(139,92,246,0.28), rgba(56,189,248,0.14) 44%, rgba(4,3,16,0.96) 82%)",
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-20 h-[280px] opacity-90">
          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sjMountainGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="35%" stopColor="#6d28d9" />
                <stop offset="55%" stopColor="#38bdf8" />
                <stop offset="80%" stopColor="#581c87" />
                <stop offset="100%" stopColor="#09071d" />
              </linearGradient>
              <linearGradient id="sjRidgeLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="48%" stopColor="#e879f9" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <path
              d="M0,255 Q190,155 370,220 T720,115 T1080,210 T1440,185 L1440,320 L0,320 Z"
              fill="url(#sjMountainGrad)"
              opacity="0.72"
            />
            <path
              d="M0,255 Q190,155 370,220 T720,115 T1080,210 T1440,185"
              fill="none"
              stroke="url(#sjRidgeLine)"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </div>

      {/* Top Search & Utility Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3">
        <button
          type="button"
          onClick={openSearch}
          className="mx-auto flex h-10 w-full max-w-[440px] items-center justify-between rounded-full bg-[#0c0921]/90 px-4 text-left text-xs text-violet-200/65 backdrop-blur-xl transition hover:border-cyan-300/40 hover:text-white"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 text-violet-300/75" />
            <span>Search songs, artists, albums...</span>
          </span>
          <kbd className="ml-2 rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] text-violet-200/80">
            Ctrl K
          </kbd>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            aria-label="Notifications"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#100b29]/90 text-violet-200/80 transition hover:text-white"
          >
            <Bell className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate("/now-playing")}
            aria-label="Open Now Playing Stage"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#100b29]/90 text-violet-200/80 transition hover:text-white"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate("/about")}
            aria-label="Settings & About"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#100b29]/90 text-violet-200/80 transition hover:text-white"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Sonic Journey Main Stage */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1400px] flex-col justify-between gap-8 pt-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              BECALIVE Sonic Journey
            </h1>
            <p className="mt-1 text-xs text-violet-200/65 sm:text-sm">
              Feel the musical evolution
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border-violet-300/25 bg-white/[0.04] px-3.5 py-1.5 text-xs text-violet-100/80">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span>{activeSong?.title || "BECALIVE"}</span>
          </div>
        </div>

        {/* 6-Stage Timeline Track */}
        <div className="relative px-2 py-6 sm:px-6">
          {/* Horizontal Track Line */}
          <div className="pointer-events-none absolute inset-x-8 bottom-11 h-[1.5px] bg-gradient-to-r from-cyan-400/45 via-fuchsia-400/55 to-amber-400/45 sm:inset-x-14" />

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {CHAPTERS.map((ch) => {
              const isSelected = ch.id === selectedId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setSelectedId(ch.id)}
                  className="group flex flex-col items-center text-center focus:outline-none"
                >
                  <span
                    className={`text-xs font-bold transition sm:text-sm ${
                      isSelected
                        ? "text-white"
                        : "text-violet-100/75 group-hover:text-white"
                    }`}
                  >
                    {ch.label}
                  </span>

                  {/* Glowing Orb */}
                  <span
                    style={{
                      background: ch.orbGradient,
                      boxShadow: isSelected
                        ? `0 0 24px ${ch.ringColor}, 0 0 8px rgba(255,255,255,0.85)`
                        : `0 0 14px ${ch.ringColor}`,
                    }}
                    className={`my-3 flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-200 ${
                      isSelected
                        ? "scale-115 border-white"
                        : "border-white/30 group-hover:scale-105"
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-white/85" />
                  </span>

                  {/* Vertical Stem into Track */}
                  <span
                    className={`h-8 w-[1.5px] transition ${
                      isSelected
                        ? "bg-gradient-to-b from-cyan-300 to-violet-400"
                        : "bg-white/25"
                    }`}
                  />

                  {/* Timestamp */}
                  <span className="mt-2 text-[11px] font-medium tabular-nums text-violet-200/65">
                    {ch.timeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Chapter Card */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-violet-300/20 bg-[#08051a]/88 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:px-5">
          <div className="flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-violet-300/35">
              <Image
                unoptimized
                src={activeSong?.image || "/covers/becalive.jpg"}
                alt={activeChapter.label}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-white sm:text-lg">
                  {activeChapter.label}
                </h2>
                <span className="rounded-full bg-white/[0.05] px-2 py-0.5 text-[10px] font-semibold tabular-nums text-cyan-200">
                  {activeChapter.timeLabel}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-violet-200/70 sm:text-sm">
                {activeChapter.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleJumpToSection}
            className="inline-flex items-center gap-2 rounded-full border-cyan-300/45 bg-white/[0.04] px-5 py-2.5 text-xs font-bold text-white shadow-[0_0_24px_rgba(56,189,248,0.22)] transition hover:border-cyan-300 hover:bg-cyan-400/15 sm:text-sm"
          >
            <span>Jump to Section</span>
            <ArrowRight className="h-4 w-4 text-cyan-300" />
          </button>
        </div>
      </div>
<CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </section>
  );
}
