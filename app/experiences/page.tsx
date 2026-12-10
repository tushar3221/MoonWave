"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  AudioWaveform,
  Bell,
  Orbit,
  Pause,
  Play,
  Search,
  Sparkles,
} from "lucide-react";
import CommandPalette from "../components/command/CommandPalette";
import { usePlayer } from "../context/AudioProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";
import { BECALIVE_AUDIO_EXPERIENCES } from "../player/becaliveAudioExperiences";

export default function ExperiencesStagePage() {
  const {
    songs,
    currentSong,
    isPlaying,
    togglePlay,
    playSong,
    becaliveExperience,
    selectBecalveExperience,
  } = usePlayer();

  const [commandOpen, setCommandOpen] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const statusTimerRef = useRef<number | null>(null);

  const becaliveSong = useMemo(
    () => songs.find((song) => song.id === "becalive") ?? null,
    [songs]
  );

  const activeSong = currentSong || becaliveSong;

  const notify = (text: string) => {
    setStatusNote(text);

    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }

    statusTimerRef.current = window.setTimeout(
      () => setStatusNote(null),
      2200
    );
  };

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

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
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const launchWorld = (modeId: BecalveExperienceId) => {
    selectBecalveExperience(modeId);

    if (activeSong?.id === "becalive") {
      if (isPlaying) {
        const label =
          BECALIVE_AUDIO_EXPERIENCES.find((experience) => experience.id === modeId)?.label ?? "BECALIVE";
        notify(`Planet Stage · ${label}`);
      } else {
        togglePlay();
      }
      return;
    }

    if (becaliveSong) {
      void playSong(becaliveSong);
      return;
    }

    notify("BECALIVE audio is not available in the catalogue.");
  };

  return (
    <div className="relative flex min-h-screen w-full overflow-x-hidden bg-[#05040c] text-[#f6f4ff] antialiased">
      {/* Full-bleed cosmic artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/images/becalive-exact-frame.jpg'), url('/images/moonwave-cosmic-background.png'), url('/hero/moonwave-world-journey.png')",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 30% 34%, rgba(5, 4, 12, 0.54) 0%, rgba(5, 4, 12, 0.22) 48%, rgba(5, 4, 12, 0.6) 100%)",
        }}
      />

      {/* Persistent Sidebar */}
      <div className="relative z-10 shrink-0">
</div>

      {/* Main Planet Stage */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between px-6 pt-4 pb-28">
        <div>
          {/* Top Bar */}
          <header className="mb-5 flex items-center justify-between gap-4">
            <div className="mx-auto flex h-[38px] w-full max-w-[460px] items-center gap-2.5 rounded-full border-violet-200/20 bg-[#060410]/25 px-4 backdrop-blur-md">
              <Search className="h-4 w-4 shrink-0 text-violet-200/80" />
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="flex-1 text-left text-[12.5px] text-violet-100/80 hover:text-white"
              >
                Search the BECALIVE universe...
              </button>
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10.5px] text-violet-100/85"
              >
                &#8984; K
              </button>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <Link
                href="/now-playing"
                aria-label="Now Playing"
                className="flex h-9 w-9 items-center justify-center rounded-full border-violet-200/20 bg-[#060410]/25 text-violet-100 backdrop-blur-md hover:border-violet-200/55"
              >
                <AudioWaveform className="h-4 w-4" />
              </Link>
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => notify("Planet Stage · Eight Interactive Worlds")}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border-violet-200/20 bg-[#060410]/25 text-violet-100 backdrop-blur-md hover:border-violet-200/55"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#e879f9]" />
              </button>
              <Link
                href="/about"
                aria-label="Moon Gupta"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 via-violet-500 to-fuchsia-500 p-[2px]"
              >
                <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0d0724]/90 text-xs font-bold text-white">
                  MG
                </span>
              </Link>
            </div>
          </header>

          {/* Planet Stage Header */}
          <section className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold tracking-[3px] text-cyan-200/95 uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                <Orbit className="h-3.5 w-3.5" />
                <span>THE PLANET STAGE · EIGHT WORLDS</span>
              </div>
              <h1
                className="bg-gradient-to-b from-white via-[#ebe4ff] to-[#a799f0] bg-clip-text text-3xl font-extrabold tracking-wide text-transparent sm:text-5xl"
                style={{ filter: "drop-shadow(0 6px 24px rgba(6, 4, 18, 0.95))" }}
              >
                Eight BECALIVE Experiences
              </h1>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-violet-100/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-sm">
                Choose one of eight distinct BECALIVE audio experiences. Each world has its own dedicated audio-file slot.
              </p>
            </div>

            <Link
              href="/now-playing"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border-violet-200/35 bg-[#060410]/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md hover:border-violet-200/65 hover:bg-violet-600/25"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-200" />
              <span>Full Now Playing Stage</span>
            </Link>
          </section>

          {/* 8 Interactive World Cards */}
          <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {BECALIVE_AUDIO_EXPERIENCES.map((exp) => {
              const num = String(exp.number).padStart(2, "0");
              const isSelected = becaliveExperience.id === exp.id;
              const isCurrentPlaying =
                isSelected && isPlaying && activeSong?.id === "becalive";

              return (
                <div
                  key={exp.id}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-4 backdrop-blur-md transition ${
                    isSelected
                      ? "border-violet-200/85 bg-violet-600/25 shadow-[0_0_26px_rgba(154,78,255,0.45)]"
                      : "border-violet-200/20 bg-[#060410]/20 hover:border-violet-200/55 hover:bg-[#060410]/35"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="rounded-full border-violet-200/25 bg-white/5 px-2.5 py-0.5 text-[10.5px] font-bold text-violet-100">
                        WORLD {num}
                      </span>
                      <button
                        type="button"
                        aria-label={`Play ${exp.label}`}
                        onClick={() => {
                          if (isCurrentPlaying) {
                            togglePlay();
                          } else {
                            launchWorld(exp.id);
                          }
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-violet-200/45 bg-gradient-to-br from-violet-500/50 to-indigo-700/50 text-white shadow-[0_0_16px_rgba(154,72,255,0.45)] hover:brightness-110"
                      >
                        {isCurrentPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="h-3.5 w-3.5 fill-current" />
                        )}
                      </button>
                    </div>

                    <h2 className="text-lg font-bold text-white">{exp.label}</h2>
                    <div className="text-xs font-medium text-cyan-200/90">
                      {exp.tagline}
                    </div>

                    <div className="mt-3 space-y-2 border-t border-violet-200/15 pt-2.5 text-[11px] text-violet-100/80">
                      <div className="flex justify-between gap-2">
                        <span className="text-violet-200/60">Audio focus</span>
                        <span className="text-right font-medium text-white">{exp.focus}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-violet-200/60">File status</span>
                        <span className="font-medium text-white">
                          {exp.status === "ready" ? "Audio ready" : "Awaiting audio"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => launchWorld(exp.id)}
                      className="rounded-full border-violet-200/30 bg-violet-600/25 px-3 py-1 text-[11px] font-semibold text-white hover:bg-violet-500/45"
                    >
                      {isSelected ? "Active Mode" : "Activate"}
                    </button>
                    <Link
                      href={`/experience/${exp.id}`}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-100/90 hover:text-white"
                    >
                      <span>Enter World</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </div>

      {statusNote && (
        <div className="fixed top-16 right-7 z-50 rounded-xl border-violet-200/40 bg-[#0b071c]/85 px-4 py-2 text-xs text-white backdrop-blur-md">
          {statusNote}
        </div>
      )}
<CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
