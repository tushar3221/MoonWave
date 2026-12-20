"use client";

import UniversalHeader from "@/app/components/layout/UniversalHeader";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Play,
  Pause,
  Sparkles,
  X,
} from "lucide-react";

import CommandPalette from "../components/command/CommandPalette";
import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import {
  BECALIVE_EXPERIENCES,
  type BecalveExperienceId,
} from "../player/sonicEngine";

import "./explore-reference.css";

const ASSETS = "/moonwave/assets/explore-premium";

export default function ExplorePage() {
  const { openSearch } = useSearchContext();

  const {
    songs,
    currentSong,
    isPlaying,
    playSong,
    togglePlay,
    becaliveExperience,
  } = usePlayer();

  const [commandOpen, setCommandOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const becaliveSong = useMemo(
    () =>
      songs.find(
        (song) =>
          song.id === "becalive" ||
          song.title?.toLowerCase().includes("becalive")
      ) ?? null,
    [songs]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        openSearch();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () =>
      window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  const handleSelectMode = (mode: BecalveExperienceId) => {
    if (!becaliveSong) return;

    if (
      currentSong?.id === becaliveSong.id &&
      becaliveExperience.id === mode
    ) {
      togglePlay();
      return;
    }

    void playSong(becaliveSong, mode);
  };

  return (
    <main className="mw-explore-premium">
      <UniversalHeader />

      <section className="mw-explore-hero">
        <div className="mw-explore-hero-copy">
          <span className="mw-explore-eyebrow">
            THE BECALIVE UNIVERSE
          </span>

          <h1>Explore</h1>

          <p>
            One creation. Eight experiences.
            <br />
            Discover sound beyond sound.
          </p>
        </div>

        <button
          type="button"
          className="mw-explore-compare"
          aria-expanded={compareOpen}
          onClick={() => setCompareOpen((value) => !value)}
        >
          <Sparkles size={15} />
          Compare Modes
        </button>
      </section>

      {compareOpen && (
        <section className="mw-explore-comparison">
          <div className="mw-explore-comparison-head">
            <h2>Compare Experiences</h2>

            <button
              type="button"
              aria-label="Close comparison"
              onClick={() => setCompareOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="mw-explore-comparison-grid">
            {BECALIVE_EXPERIENCES.map((mode) => (
              <button
                type="button"
                key={mode.id}
                aria-pressed={becaliveExperience.id === mode.id}
                onClick={() => handleSelectMode(mode.id)}
              >
                <strong>{mode.label}</strong>
                <small>{mode.focus}</small>
                <p>{mode.tagline}</p>
              </button>
            ))}
          </div>
        </section>
      )}

      <section
        className="mw-explore-grid"
        aria-label="BECALIVE audio experiences"
      >
        {BECALIVE_EXPERIENCES.map((mode) => {
          const selected = becaliveExperience.id === mode.id;

          const playing =
            selected &&
            isPlaying &&
            currentSong?.id === becaliveSong?.id;

          const artwork = `${ASSETS}/card-${String(
            mode.number
          ).padStart(2, "0")}.webp`;

          return (
            <button
              type="button"
              key={mode.id}
              className="mw-explore-card"
              aria-pressed={selected}
              aria-label={`${playing ? "Pause" : "Play"} ${mode.label}`}
              onClick={() => handleSelectMode(mode.id)}
            >
              <Image
                src={artwork}
                alt=""
                fill
                unoptimized
                className="mw-explore-art"
                sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw"
              />

              <span className="mw-explore-shade" />

              <span className="mw-explore-badge">
                {selected ? "Active Mode" : "BECALIVE"}
              </span>

              <span className="mw-explore-play">
                {playing ? (
                  <Pause size={15} fill="currentColor" />
                ) : (
                  <Play size={15} fill="currentColor" />
                )}
              </span>

              <span className="mw-explore-card-copy">
                <strong>{mode.label}</strong>
                <small>{mode.focus}</small>
              </span>
            </button>
          );
        })}
      </section>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </main>
  );
}
