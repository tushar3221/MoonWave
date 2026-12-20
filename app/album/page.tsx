"use client";

import UniversalHeader from "@/app/components/layout/UniversalHeader";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Disc3,
  Heart,
  Headphones,
  Info,
  ListMusic,
  Music2,
  Pause,
  Play,
  Shuffle,
  Sparkles,
  Waves,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { useLibrary } from "../context/LibraryProvider";
import { BECALIVE_AUDIO_EXPERIENCES, BECALIVE_DURATIONS } from "../player/becaliveAudioExperiences";
import type { BecalveExperienceId } from "../player/sonicEngine";

import "./album-reference.css";

const HERO = "/moonwave/assets/album-premium/hero.webp";
const COVER = "/covers/becalive-official.png";
const EXPERIENCE_ART: Record<BecalveExperienceId, string> = {
  "spatial-8d": "spatial-8d.png",
  instrumental: "instrumental.png",
  vocal: "vocal.png",
  atmospheric: "atmosphere.png",
  remix: "remix.png",
  live: "live.png",
  "moonwave-signature": "signature.png",
  original: "orignal.png",
};

function formatDuration(seconds: number) {
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

type AlbumTab = "tracks" | "experiences" | "about" | "credits";

export default function AlbumPage() {
  const { openSearch } = useSearchContext();

  const {
    songs,
    currentSong,
    isPlaying,
    playSong,
    togglePlay,
    becaliveExperience,
  } = usePlayer();

  const { isFavorite, toggleFavorite } = useLibrary();

  const [activeTab, setActiveTab] = useState<AlbumTab>("tracks");

  const becaliveSong =
    songs.find((song) => song.id === "becalive") ?? null;

  const isBecaliveCurrent = currentSong?.id === "becalive";
  const isCurrent = isBecaliveCurrent && becaliveExperience.id === "master";
  const isLiked = isFavorite("becalive");

  const playAlbum = () => {
    if (!becaliveSong) return;

    if (isCurrent) {
      void togglePlay();
    } else {
      void playSong(becaliveSong);
    }
  };

  const playExperience = (id: BecalveExperienceId) => {
    if (!becaliveSong) return;

    if (isBecaliveCurrent && becaliveExperience.id === id) {
      void togglePlay();
    } else {
      void playSong(becaliveSong, id);
    }
  };

  const shuffleAlbum = () => {
    if (!becaliveSong) return;
    const editions = BECALIVE_AUDIO_EXPERIENCES.filter(
      (edition) => !isBecaliveCurrent || edition.id !== becaliveExperience.id
    );
    if (!editions.length) return;

    const random = new Uint32Array(1);
    window.crypto.getRandomValues(random);
    const next = editions[random[0] % editions.length];
    if (next) void playSong(becaliveSong, next.id);
  };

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
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  const tabs: { id: AlbumTab; label: string; icon: typeof Music2 }[] = [
    { id: "tracks", label: "Tracks", icon: ListMusic },
    { id: "experiences", label: "Experiences", icon: Headphones },
    { id: "about", label: "About", icon: Info },
    { id: "credits", label: "Credits", icon: Disc3 },
  ];

  return (
    <main className="mw-album-page">

      {/* Cinematic album backdrop */}
      <div className="mw-album-backdrop" aria-hidden="true">
        <Image
          src={HERO}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
        />
        <div className="mw-album-backdrop-shade" />
      </div>

      <div className="mw-album-content">

        {/* Top navigation */}
        <UniversalHeader />

        {/* Album hero */}
        <section className="mw-album-hero">

          <div className="mw-album-cover-stage">
            <div className="mw-album-vinyl" aria-hidden="true" />
            <div className="mw-album-cover-wrap">
            <Image
              src={COVER}
              alt="BECALIVE official album artwork"
              fill
              priority
              unoptimized
              sizes="(max-width: 700px) 220px, 310px"
              className="mw-album-cover"
            />
          </div>

          </div>
          <div className="mw-album-hero-info">
            <div className="mw-album-eyebrow">
              <Sparkles size={14} />
              ORIGINAL ALBUM · MOONWAVE
            </div>

            <h1>BECALIVE</h1>
            <h2 className="mw-album-subtitle">
              A Musical Experience by MOON
            </h2>
            <p className="mw-album-mantra">
              FEEL THE MUSIC. REMEMBER HUMANITY. BE ALIVE.
            </p>

            <div className="mw-album-artist">
              <span>Moon Gupta</span>
              <span className="mw-album-dot">·</span>
              <span>2026</span>
              <span className="mw-album-dot">·</span>
              <span>1 original track</span>
              <span className="mw-album-dot">·</span>
              <span>6:06</span>
            </div>

            <p className="mw-album-description">
              One creation. Eight ways to experience it.
              A musical journey about humanity, kindness
              and the meaning of being alive.
            </p>

            <div className="mw-album-actions">
              <button
                type="button"
                onClick={playAlbum}
                disabled={!becaliveSong}
                className="mw-album-primary"
              >
                {isCurrent && isPlaying ? (
                  <Pause size={17} fill="currentColor" />
                ) : (
                  <Play size={17} fill="currentColor" />
                )}
                {isCurrent && isPlaying ? "Pause Album" : "Play Album"}
              </button>

              <button
                type="button"
                onClick={shuffleAlbum}
                disabled={!becaliveSong}
                title="Play a random sonic edition"
                className="mw-album-secondary"
              >
                <Shuffle size={17} />
                Shuffle
              </button>

              <button
                type="button"
                onClick={() => toggleFavorite("becalive")}
                aria-pressed={isLiked}
                className={`mw-album-secondary ${isLiked ? "is-liked" : ""}`}
              >
                <Heart size={17} fill={isLiked ? "currentColor" : "none"} />
                {isLiked ? "Saved" : "Save Album"}
              </button>
            </div>
          </div>
        </section>

        {/* Album facts */}
        <section className="mw-album-facts">
          <div>
            <Disc3 />
            <span>ORIGINAL RELEASE</span>
            <strong>2026</strong>
          </div>
          <div>
            <Music2 />
            <span>TRACKS</span>
            <strong>1 Original + 8 Variations</strong>
          </div>
          <div>
            <Activity />
            <span>DURATION</span>
            <strong>6:06</strong>
          </div>
          <div>
            <Waves />
            <span>GENRE</span>
            <strong>Cinematic Electronic Pop</strong>
          </div>
        </section>

        {/* Album tabs */}
        <nav className="mw-album-tabs" aria-label="Album sections">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              onClick={() => setActiveTab(id)}
              aria-pressed={activeTab === id}
              className={activeTab === id ? "active" : ""}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        <div className="mw-album-dashboard">

          <aside className="mw-album-story">
            <h2>The Album Experience</h2>
            <h3>More Than Music</h3>
            <p>
              BECALIVE is not just an album.
              It is a journey through emotions,
              humanity, kindness and connection.
            </p>
            <Link href="/our-message">
              Explore the Story <ArrowRight size={14} />
            </Link>
            <div className="mw-album-story-art" />
          </aside>

          <div className="mw-album-centre">

        {/* Tracks */}
        {activeTab === "tracks" && (
          <section className="mw-album-section">
            <div className="mw-album-section-heading">
              <div>
                <h2>Original Track</h2>
                <p>The original BECALIVE recording.</p>
              </div>
              <span>1 TRACK</span>
            </div>

            {becaliveSong ? (
              <button
                type="button"
                onClick={playAlbum}
                className="mw-album-track"
              >
                <span className="mw-album-track-number">01</span>

                <div className="mw-album-track-cover">
                  <Image
                    src={COVER}
                    alt=""
                    fill
                    unoptimized
                    sizes="54px"
                  />
                </div>

                <div className="mw-album-track-info">
                  <strong>BECALIVE</strong>
                  <span>Moon Gupta · Original Master</span>
                </div>

                <span className="mw-album-track-duration">6:06</span>

                <span className="mw-album-track-play">
                  {isCurrent && isPlaying ? (
                    <Pause size={17} fill="currentColor" />
                  ) : (
                    <Play size={17} fill="currentColor" />
                  )}
                </span>
              </button>
            ) : (
              <p className="mw-album-empty">
                BECALIVE is currently unavailable in the catalogue.
              </p>
            )}

            <div className="mw-album-track-note">
              <Info size={15} />
              Explore all eight sonic variations of BECALIVE below.
            </div>
          </section>
        )}

        {/* Eight experiences */}
        {(activeTab === "tracks" || activeTab === "experiences") && (
          <section className="mw-album-section">
            <div className="mw-album-section-heading">
              <div>
                <h2>Eight Sonic Variations</h2>
                <p>One original creation, experienced in eight ways.</p>
              </div>
              <Link href="/experiences">
                Planet Stage <ArrowRight size={14} />
              </Link>
            </div>

            <div className="mw-album-experience-grid">
              {BECALIVE_AUDIO_EXPERIENCES.map((experience) => {
                const selected =
                  isBecaliveCurrent && becaliveExperience.id === experience.id;

                const active = selected && isBecaliveCurrent && isPlaying;

                return (
                  <button
                    type="button"
                    key={experience.id}
                    onClick={() => playExperience(experience.id)}
                    disabled={!becaliveSong}
                    className={`mw-album-experience ${selected ? "selected" : ""}`}
                  >
                    <div className="mw-album-experience-art">
                      <Image
                        src={`/moonwave/experiences/${EXPERIENCE_ART[experience.id]}`}
                        alt=""
                        fill
                        unoptimized
                        sizes="(max-width: 600px) 50vw, 180px"
                      />
                      <span>{String(experience.number).padStart(2, "0")}</span>
                    </div>

                    <div className="mw-album-experience-info">
                      <strong>{experience.label}</strong>
                      <span>{experience.focus}</span>
                      <small>
                        {experience.status === "ready"
                          ? "Dedicated audio"
                          : "Original audio preview"}
                      </small>
                    </div>

                    <span className="mw-album-edition-duration">
                      {formatDuration(BECALIVE_DURATIONS[experience.id])}
                    </span>
                    <span className="mw-album-experience-play">
                      {active ? (
                        <Pause size={16} fill="currentColor" />
                      ) : (
                        <Play size={16} fill="currentColor" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* About */}
        {activeTab === "about" && (
          <section className="mw-album-section mw-album-text-panel">
            <h2>About BECALIVE</h2>
            <p>
              BECALIVE is an original musical creation built around one
              simple human message: it is not hard to become kind and happy.
            </p>
            <p>
              It explores the relationship between humanity, consciousness,
              connection and the way we treat one another.
            </p>
            <blockquote>
              A Creation for Humanity.
              <br />
              Music beyond music.
            </blockquote>
          </section>
        )}

        {/* Credits */}
        {activeTab === "credits" && (
          <section className="mw-album-section mw-album-text-panel">
            <h2>Album Credits</h2>
            <div className="mw-album-credit">
              <span>Artist</span>
              <strong>Moon Gupta</strong>
            </div>
            <div className="mw-album-credit">
              <span>Album</span>
              <strong>BECALIVE</strong>
            </div>
            <div className="mw-album-credit">
              <span>Genre</span>
              <strong>Cinematic Electronic Pop</strong>
            </div>
            <div className="mw-album-credit">
              <span>Release year</span>
              <strong>2026</strong>
            </div>
            <p className="mw-album-credit-note">
              Additional production and recording credits will be published
              when the final official credit sheet is available.
            </p>
          </section>
        )}

        </div>

        {/* Highlights */}
        <section className="mw-album-highlights">
          <div className="mw-album-highlight-title">
            <Sparkles size={19} />
            <h2>Album Highlights</h2>
          </div>

          <div className="mw-album-highlight-grid">
            <div>
              <span>01</span>
              <strong>One Original Creation</strong>
              <p>A single complete musical statement.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Eight Sonic Dimensions</strong>
              <p>Different listening perspectives.</p>
            </div>
            <div>
              <span>03</span>
              <strong>A Human Message</strong>
              <p>Kindness, connection and humanity.</p>
            </div>
          </div>
        </section>

        </div>

        <section className="mw-album-sonic-strip">
          <h2>Eight Sonic Dimensions</h2>

          {BECALIVE_AUDIO_EXPERIENCES.map((experience) => (
            <button
              type="button"
              key={experience.id}
              onClick={() => playExperience(experience.id)}
              disabled={!becaliveSong}
              aria-label={`Play ${experience.label}`}
              className="mw-album-sonic-card"
            >
              <Image
                src={`/moonwave/experiences/${EXPERIENCE_ART[experience.id]}`}
                alt=""
                fill
                unoptimized
                sizes="140px"
              />
              <span>{experience.label}</span>
            </button>
          ))}
        </section>

      </div>
    </main>
  );
}
