"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import {
  Activity,
  ArrowRight,
  AudioLines,
  Command,
  Crown,
  Pause,
  Play,
  Search,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import {
  BECALIVE_EXPERIENCES,
  type BecalveExperienceId,
} from "../player/sonicEngine";

import "./becalive-reference.css";

const ASSETS = "/moonwave/assets/becalive-premium";

export default function BecalveUniversePage() {
  const { openSearch } = useSearchContext();

  const {
    songs,
    currentSong,
    isPlaying,
    togglePlay,
    playSong,
    becaliveExperience,
  } = usePlayer();

  const becaliveSong = useMemo(
    () => songs.find((song) => song.id === "becalive") ?? null,
    [songs]
  );

  const isBecalvePlaying =
    isPlaying && currentSong?.id === "becalive" && becaliveExperience.id === "master";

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
        openSearch();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () =>
      window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  const handlePlay = () => {
    if (!becaliveSong) return;

    if (currentSong?.id === becaliveSong.id && becaliveExperience.id === "master") {
      void togglePlay();
    } else {
      void playSong(becaliveSong);
    }
  };

  const handleMode = (mode: BecalveExperienceId) => {
    if (!becaliveSong) return;

    if (
      currentSong?.id === becaliveSong.id &&
      becaliveExperience.id === mode
    ) {
      void togglePlay();
      return;
    }

    void playSong(becaliveSong, mode);
  };

  return (
    <main className="mw-becalive-premium">

      <header className="mw-ref-header">
        <button
          type="button"
          className="mw-ref-search"
          onClick={openSearch}
        >
          <Search size={19} />
          <span>Search the BECALIVE universe...</span>
          <kbd>⌘ K</kbd>
        </button>

        <div className="mw-ref-tools">
          <button
            type="button"
            aria-label="Spatial 8D"
            onClick={() => handleMode("spatial-8d")}
          >
            <Activity size={19} />
          </button>

          <button
            type="button"
            aria-label="Quick actions"
            onClick={openSearch}
          >
            <Command size={18} />
          </button>

          <Link href="/now-playing" aria-label="Now Playing">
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

      <section className="mw-bc-hero">

        <div className="mw-bc-record-stage">
          <div className="mw-bc-vinyl" aria-hidden="true">
            <span />
          </div>

          <div className="mw-bc-cover">
            <Image
              src="/moonwave/assets/becalive-cover-hd.png"
              alt="BECALIVE — A Creation for Humanity"
              fill
              priority
              unoptimized
              sizes="340px"
            />
          </div>
        </div>

        <div className="mw-bc-hero-copy">

          <div className="mw-bc-eyebrow">
            <span />
            BECALIVE
            <span />
          </div>

          <h1>BECALIVE</h1>

          <p className="mw-bc-subtitle">
            A Creation for Humanity
          </p>

          <div className="mw-bc-rule" />

          <p className="mw-bc-message">
            A musical message that transcends boundaries,
            uniting hearts, inspiring kindness and
            reminding us — we are human.
          </p>

          <div className="mw-bc-actions">
            <button
              type="button"
              className="mw-bc-play"
              onClick={handlePlay}
              disabled={!becaliveSong}
            >
              {isBecalvePlaying ? (
                <Pause size={17} fill="currentColor" />
              ) : (
                <Play size={17} fill="currentColor" />
              )}

              {isBecalvePlaying
                ? "Pause BECALIVE"
                : "Play BECALIVE"}
            </button>

            <Link href="/explore" className="mw-bc-explore">
              Explore All Modes
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>
      </section>

      <section className="mw-bc-experiences">

        <div className="mw-bc-section-heading">
          <AudioLines size={29} />

          <h2>
            Eight Ways to Experience <em>BECALIVE</em>
          </h2>

          <span className="mw-bc-heading-line" />

          <small>{becaliveExperience.shortLabel}</small>
        </div>

        <div className="mw-bc-grid">
          {BECALIVE_EXPERIENCES.map((mode) => {
            const signature = mode.id === "moonwave-signature";
            const selected = becaliveExperience.id === mode.id;

            return (
              <button
                type="button"
                key={mode.id}
                className="mw-bc-mode"
                data-signature={signature}
                aria-pressed={selected}
                onClick={() => handleMode(mode.id)}
                disabled={!becaliveSong}
              >
                <span className="mw-bc-orb">

                  <Image
                    src={`${ASSETS}/card-${String(
                      mode.number
                    ).padStart(2, "0")}.webp`}
                    alt=""
                    fill
                    unoptimized
                    sizes="160px"
                  />

                  <span className="mw-bc-orb-play">
                    {selected && isPlaying && currentSong?.id === "becalive" ? (
                      <Pause size={23} fill="currentColor" />
                    ) : (
                      <Play size={23} fill="currentColor" />
                    )}
                  </span>

                  {signature && (
                    <span className="mw-bc-crown">
                      <Crown size={25} />
                    </span>
                  )}
                </span>

                <strong>{mode.label}</strong>
                <small>{mode.focus}</small>
              </button>
            );
          })}
        </div>
      </section>

    </main>
  );
}
