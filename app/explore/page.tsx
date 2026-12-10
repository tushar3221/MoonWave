"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bell,
  Play,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import CommandPalette from "../components/command/CommandPalette";
import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";

interface ExploreModeCard {
  id: BecalveExperienceId;
  title: string;
  subtitle: string;
  surface: string;
  orb: string;
  profile: string;
  space: string;
}

const EXPLORE_MODES: ExploreModeCard[] = [
  {
    id: "original",
    title: "Original",
    subtitle: "Pure Studio",
    surface: "from-[#173688] via-[#151348] to-[#070618]",
    orb: "bg-cyan-400/35",
    profile: "Studio Master · Full Spectrum",
    space: "Centered Reference",
  },
  {
    id: "spatial-8d",
    title: "Spatial 8D",
    subtitle: "Immersive 360°",
    surface: "from-[#3b156e] via-[#1c0f47] to-[#070517]",
    orb: "bg-fuchsia-400/30",
    profile: "Orbital Pan · Headphone Stage",
    space: "360° Soundfield",
  },
  {
    id: "instrumental",
    title: "Instrumental",
    subtitle: "Orchestral",
    surface: "from-[#22166b] via-[#141242] to-[#060516]",
    orb: "bg-indigo-400/35",
    profile: "Layered Synths · Pure Harmony",
    space: "Wide Harmonic Hall",
  },
  {
    id: "live",
    title: "Live",
    subtitle: "Energetic",
    surface: "from-[#58156e] via-[#240d42] to-[#080517]",
    orb: "bg-rose-400/25",
    profile: "Stage Dynamics · High Presence",
    space: "Arena Resonance",
  },
  {
    id: "remix",
    title: "Remix",
    subtitle: "Elevated",
    surface: "from-[#281570] via-[#160f3f] to-[#060516]",
    orb: "bg-violet-400/35",
    profile: "Sub Drive · 1.05x Cadence",
    space: "Club Orbit",
  },
  {
    id: "vocal",
    title: "Vocal",
    subtitle: "Emotional",
    surface: "from-[#521566] via-[#220d3c] to-[#070516]",
    orb: "bg-purple-400/30",
    profile: "Vocal Clarity · Warm Midrange",
    space: "Intimate Spotlight",
  },
  {
    id: "atmospheric",
    title: "Atmospheric",
    subtitle: "Ambient",
    surface: "from-[#122e78] via-[#111547] to-[#060516]",
    orb: "bg-sky-400/30",
    profile: "Velvet Drift · 0.94x Tempo",
    space: "Deep Cosmos",
  },
  {
    id: "moonwave-signature",
    title: "MoonWave Signature",
    subtitle: "Exclusive",
    surface: "from-[#3b1578] via-[#190e46] to-[#070517]",
    orb: "bg-violet-300/30",
    profile: "Violet + Cyan Flagship Curve",
    space: "Lunar Horizon",
  },
];


export default function ExplorePage() {
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    playSong,
    becaliveExperience,
    selectBecalveExperience,
  } = usePlayer();

  const [commandOpen, setCommandOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const becaliveSong = useMemo(() => {
    return (
      songs.find(
        (s) =>
          s.id === "becalive" || s.title?.toLowerCase().includes("becalive")
      ) ||
      currentSong ||
      songs[0] ||
      null
    );
  }, [songs, currentSong]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  const handleSelectMode = (mode: BecalveExperienceId) => {
    selectBecalveExperience(mode);
    if (becaliveSong) {
      void playSong(becaliveSong);
    }
  };

  return (
    <div className="overflow-hidden relative flex min-h-screen w-full overflow-x-hidden bg-[#040310] text-[#f5f2ff]">
<div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#050411]/90 via-[#070518]/45 to-[#050411]/50" />
<div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#050411]/90 via-[#070518]/45 to-[#050411]/50" />
      {/* Clean Deep Cosmic Glow */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-1/4 top-0 h-[520px] w-[520px] rounded-full bg-violet-700/20 blur-[160px]" />
        <div className="absolute right-10 top-20 h-[400px] w-[400px] rounded-full bg-indigo-500/15 blur-[150px]" />
        <div className="absolute bottom-24 left-1/3 h-[340px] w-[480px] rounded-full bg-cyan-500/10 blur-[160px]" />
      </div>

      {/* Main Explore Content */}
      <main className="relative z-10 flex-1 overflow-y-auto pb-32 pt-4 px-0">
        <div className="mx-auto w-full max-w-full px-4 sm:px-6 lg:px-7 space-y-6">
          {/* Top Bar */}
          <header className="flex items-center justify-between gap-4">
            <div className="hidden w-12 sm:block" />

            <button
              type="button"
              onClick={openSearch}
              className="flex h-10 w-full max-w-[440px] items-center justify-between rounded-full bg-[#0b0820]/90 px-4 text-left text-[12.5px] text-violet-200/65 backdrop-blur-xl transition hover:-400/45 hover:text-white"
            >
              <span className="flex items-center gap-2.5">
                <Search className="h-3.5 w-3.5 text-violet-300/80" />
                <span>Search</span>
              </span>
              <kbd className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-violet-200/80">
                ⌘ K
              </kbd>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectMode("spatial-8d")}
                aria-label="Spatial Mode"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0e0a26]/90 text-violet-200/80 transition hover:-400/50 hover:text-cyan-300"
              >
                <Activity className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0e0a26]/90 text-violet-200/80 transition hover:-400/50 hover:text-white"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-400" />
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-full -300/40 bg-gradient-to-br from-violet-500 to-cyan-500 text-xs font-bold text-white shadow-[0_0_16px_rgba(139,92,246,0.45)]">
                MG
              </div>
            </div>
          </header>

          {/* Explore Title + Compare Modes Button */}
          <section className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-[38px]">
                Explore
              </h1>
              <p className="mt-1 text-xs text-violet-200/70 sm:text-[13.5px]">
                Dive deeper into the BECALIVE universe
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCompareOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full -300/25 bg-[#120d2e]/90 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:-300/60 hover:bg-violet-600/35"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>Compare Modes</span>
            </button>
          </section>

          {/* Optional Compare Modes Drawer */}
          {compareOpen && (
            <section className="rounded-2xl -300/25 bg-[#0b0822]/95 p-4 backdrop-blur-xl">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
                  BECALIVE Experience Matrix Comparison
                </h2>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  aria-label="Close comparison"
                  className="rounded-lg p-1 text-violet-200/70 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {EXPLORE_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMode(m.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      becaliveExperience.id === m.id
                        ? "border-cyan-300/70 bg-violet-600/25"
                        : "border-white/10 bg-white/[0.03] hover:border-violet-300/40"
                    }`}
                  ><div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#050411]/90 via-[#070518]/45 to-[#050411]/55" />
                    <p className="text-xs font-bold text-white">{m.title}</p>
                    <p className="mt-0.5 text-[10.5px] text-cyan-200/80">{m.profile}</p>
                    <p className="mt-0.5 text-[10px] text-violet-200/60">{m.space}</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 2x4 BECALIVE Experience Cards Grid */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_MODES.map((mode, idx) => {
              const isSelected = becaliveExperience.id === mode.id;
              return (
                <div
                  key={mode.id}
                  onClick={() => handleSelectMode(mode.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && handleSelectMode(mode.id)}
                  className={`group relative flex h-[176px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border bg-gradient-to-br ${mode.surface} p-5 transition duration-300 hover:-translate-y-1 sm:h-[188px] ${
                    isSelected
                      ? "shadow-[0_18px_48px_rgba(34,211,238,0.34),0_0_36px_rgba(139,92,246,0.42)]"
                      : "shadow-[0_16px_40px_rgba(0,0,0,0.55)] hover:shadow-[0_20px_48px_rgba(124,58,237,0.34)]"
                  }`}
                >
                  <img
                    src={`/moonwave/assets/modes/mode-${String(((idx ?? 0) % 8) + 1).padStart(2, "0")}.png`}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-85"
                  />
                  <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#050411]/90 via-[#070518]/45 to-[#050411]/55" />
                  <div
                    className={`pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full ${mode.orb} blur-2xl transition duration-500 group-hover:scale-125`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#040310]/85 to-transparent" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-violet-100/90 backdrop-blur-md">
                      {isSelected ? "Active Mode" : "BECALIVE"}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition group-hover:-300 group-hover:bg-violet-600">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                      {mode.title}
                    </h2>
                    <p className="mt-0.5 text-xs italic text-violet-100/80">
                      {mode.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </main>

<CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
