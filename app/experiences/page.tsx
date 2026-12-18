"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  AudioWaveform,
  Command,
  Orbit,
  Pause,
  Play,
  Search,
} from "lucide-react";

import CommandPalette from "../components/command/CommandPalette";
import { usePlayer } from "../context/AudioProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";
import { BECALIVE_AUDIO_EXPERIENCES } from "../player/becaliveAudioExperiences";

import "./experiences-reference.css";

const ASSETS = "/moonwave/assets/experiences-premium";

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
      ) return;

      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () =>
      window.removeEventListener("keydown", onKeyDown);
  }, []);

  const launchWorld = (modeId: BecalveExperienceId) => {
    selectBecalveExperience(modeId);

    if (currentSong?.id === "becalive") {
      if (isPlaying) {
        const label =
          BECALIVE_AUDIO_EXPERIENCES.find(
            (experience) => experience.id === modeId
          )?.label ?? "BECALIVE";

        notify(`Planet Stage · ${label}`);
      } else {
        void togglePlay();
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
    <main className="mw-experiences-premium">

      <header className="mw-ref-header">
        <button
          type="button"
          className="mw-ref-search"
          onClick={() => setCommandOpen(true)}
        >
          <Search size={19} />
          <span>Search the BECALIVE universe...</span>
          <kbd>⌘ K</kbd>
        </button>

        <div className="mw-ref-tools">
          <Link href="/now-playing" aria-label="Now Playing">
            <Activity size={19} />
          </Link>

          <button
            type="button"
            aria-label="Quick actions"
            onClick={() => setCommandOpen(true)}
          >
            <Command size={18} />
          </button>

          <Link href="/about" aria-label="Moon Gupta">
            <Image
              unoptimized
              width={44}
              height={44}
              src="/moonwave/assets/home-clean/profile.png"
              alt=""
            />
          </Link>
        </div>
      </header>

      <section className="mw-exp-hero">

        <div className="mw-exp-hero-copy">
          <div className="mw-exp-eyebrow">
            <Orbit size={17} />
            THE PLANET STAGE · EIGHT WORLDS
          </div>

          <h1>Eight Sonic Dimensions</h1>

          <p>
            One creation. Eight ways to feel it.
            <br />
            Discover the many dimensions of BECALIVE.
          </p>
        </div>

        <Link href="/now-playing" className="mw-exp-now">
          <AudioWaveform size={17} />
          Now Playing
        </Link>

      </section>

      {BECALIVE_AUDIO_EXPERIENCES.some(
        (exp) => exp.status !== "ready"
      ) && (
        <p className="mw-exp-notice">
          Dedicated audio editions are coming soon.
          Unreleased dimensions currently use the
          original BECALIVE recording.
        </p>
      )}

      <section
        className="mw-exp-grid"
        aria-label="Eight Sonic Dimensions"
      >
        {BECALIVE_AUDIO_EXPERIENCES.map((exp) => {
          const num = String(exp.number).padStart(2, "0");
          const isSelected = becaliveExperience.id === exp.id;

          const isCurrentPlaying =
            isSelected &&
            isPlaying &&
            currentSong?.id === "becalive";

          return (
            <article
              key={exp.id}
              className="mw-exp-card"
              data-selected={isSelected}
            >
              <Image
                src={`${ASSETS}/card-${num}.webp`}
                alt=""
                fill
                unoptimized
                sizes="(max-width: 600px) 100vw, 25vw"
                className="mw-exp-art"
              />

              <div className="mw-exp-shade" />

              <div className="mw-exp-card-top">
                <span>WORLD {num}</span>

                <button
                  type="button"
                  className="mw-exp-play"
                  aria-label={`${isCurrentPlaying ? "Pause" : "Play"} ${exp.label}`}
                  onClick={() => {
                    if (isCurrentPlaying) {
                      void togglePlay();
                    } else {
                      launchWorld(exp.id);
                    }
                  }}
                >
                  {isCurrentPlaying ? (
                    <Pause size={15} fill="currentColor" />
                  ) : (
                    <Play size={15} fill="currentColor" />
                  )}
                </button>
              </div>

              <div className="mw-exp-card-content">

                <h2>{exp.label}</h2>
                <p>{exp.focus}</p>

                <div className="mw-exp-card-actions">

                  <button
                    type="button"
                    className="mw-exp-select"
                    aria-pressed={isSelected}
                    onClick={() => launchWorld(exp.id)}
                  >
                    {isSelected ? "Selected" : "Select Mode"}
                  </button>

                  <Link
                    href={`/experience/${exp.id}`}
                    className="mw-exp-enter"
                  >
                    Enter World
                    <ArrowRight size={13} />
                  </Link>

                </div>
              </div>
            </article>
          );
        })}
      </section>

      {statusNote && (
        <div className="mw-exp-toast" role="status">
          {statusNote}
        </div>
      )}

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />

    </main>
  );
}
