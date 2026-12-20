"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Activity, ArrowRight, Check, Heart, Play, Pause,
  Plus, Search, Sparkles, Layers, Headphones,
  Music2, Globe2, Info, AudioLines, Crown
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import { useLibrary } from "../context/LibraryProvider";
import type { BecalveExperienceId } from "../player/sonicEngine";
import "./artist-reference.css";

const ASSETS = "/moonwave/assets/artist-premium";
const COVER = "/covers/becalive.jpg";

const MODES: {
  id: BecalveExperienceId;
  title: string;
  image: string;
}[] = [
  { id: "spatial-8d", title: "8D Audio", image: "discography-03.webp" },
  { id: "instrumental", title: "Instrumental", image: "discography-04.webp" },
  { id: "vocal", title: "Vocal Boost", image: "release-01.webp" },
  { id: "atmospheric", title: "Atmosphere", image: "discography-06.webp" },
  { id: "remix", title: "Slowed + Reverb", image: "release-02.webp" },
  { id: "live", title: "Piano-Led Instrumental", image: "release-04.webp" },
  { id: "moonwave-signature", title: "BECALIVE Signature", image: "playlist-02.webp" },
  { id: "original", title: "8D Instrumental", image: "release-03.webp" },
];


const ARTIST_ARTWORK: Record<string, string> = {
  "spatial-8d": "/moonwave/experiences/spatial-8d.png",
  "instrumental": "/moonwave/experiences/instrumental.png",
  "vocal": "/moonwave/experiences/vocal.png",
  "atmospheric": "/moonwave/experiences/atmosphere.png",
  "remix": "/moonwave/experiences/remix.png",
  "live": "/moonwave/experiences/live.png",
  "moonwave-signature": "/moonwave/experiences/signature.png",
  "original": "/moonwave/experiences/orignal.png",
};

export default function ArtistPage() {
  const { openSearch } = useSearchContext();
  const {
    songs, currentSong, isPlaying, playSong,
    togglePlay, becaliveExperience
  } = usePlayer();

  const { isFavorite, toggleFavorite } = useLibrary();
  const [following, setFollowing] = useState(false);
  const [tab, setTab] = useState("Overview");

  const song = songs.find(s => s.id === "becalive") ?? null;
  const playing = Boolean(song && currentSong?.id === song.id && becaliveExperience.id === "master" && isPlaying);

  const play = () => {
    if (!song) return;
    if (currentSong?.id === song.id && becaliveExperience.id === "master") void togglePlay();
    else void playSong(song);
  };

  const playMode = (id: BecalveExperienceId) => {
    if (!song) return;
    if (currentSong?.id === song.id && becaliveExperience.id === id) void togglePlay();
    else void playSong(song, id);
  };

  const navigate = (name: string) => {
    setTab(name);
    document.getElementById(
      name === "Overview" ? "artist-top" : `artist-${name.toLowerCase()}`
    )?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="mw-artist-page" id="artist-top">
      <section className="mw-artist-hero">
        <Image
          src={`${ASSETS}/hero.webp`}
          alt=""
          fill priority unoptimized
          sizes="100vw"
          className="mw-artist-hero-image"
        />
        <div className="mw-artist-shade" />

        <header className="mw-artist-toolbar">
          <button onClick={openSearch} aria-label="Search">
            <Search size={17} /> <span>Search music, artists, experiences...</span>
            <kbd>⌘ K</kbd>
          </button>
          <button onClick={() => playMode("spatial-8d")} aria-label="Spatial audio">
            <Activity size={17} /> SPATIAL
          </button>
        </header>

        <div className="mw-artist-identity">
          <div className="mw-artist-intro">
            <div className="mw-artist-eyebrow">
              <AudioLines size={15} /> ARTIST · CREATOR · STORYTELLER
            </div>
            <h1>MOON</h1>
            <p className="mw-artist-tagline">
              Music beyond sound — a journey through emotion, space and humanity.
            </p>
            <p className="mw-artist-description">
              Creator of BECALIVE and founder of MoonWave.
              MOON brings music, technology and human emotion together,
              inviting listeners to slow down, feel deeply and reconnect
              with what makes us human.
            </p>

            <div className="mw-artist-stats">
              <span><Music2 /> <b>1</b> Original Creation</span>
              <span><Headphones /> <b>8</b> Experiences</span>
              <span><Heart /> <b>1</b> Human Message</span>
            </div>

            <div className="mw-artist-actions">
              <button className="mw-artist-primary" onClick={play} disabled={!song}>
                {playing ? <Pause size={15} /> : <Play size={15} />}
                {playing ? "Pause BECALIVE" : "Play BECALIVE"}
              </button>
              <button onClick={() => setFollowing(v => !v)} aria-pressed={following}>
                {following ? <Check size={15} /> : <Plus size={15} />}
                {following ? "Following" : "Follow"}
              </button>
              <Link href="/our-message">Our Message <ArrowRight size={14} /></Link>
            </div>
          </div>

          <Link href="/becalive" className="mw-artist-signature">
            <Image src={COVER} alt="BECALIVE" width={100} height={100} unoptimized />
            <div>
              <small>SIGNATURE CREATION</small>
              <h3>BECALIVE</h3>
              <p>8 Dimensions · 1 Message</p>
              <span>Enter Universe <ArrowRight size={13} /></span>
            </div>
          </Link>
        </div>
      </section>

      <nav className="mw-artist-tabs" aria-label="Artist sections">
        {["Overview", "Discography", "Popular", "Experiences", "About"].map(name => (
          <button key={name} onClick={() => navigate(name)}
            className={tab === name ? "active" : ""}>
            {name}
          </button>
        ))}
      </nav>

      <div className="mw-artist-content">
        <div className="mw-artist-dashboard">
          <div className="mw-artist-main">
            <section>
              <div className="mw-artist-heading">
                <div>
                  <h2><AudioLines /> Latest Creation</h2>
                  <p>The latest transmissions from MOON&apos;s universe.</p>
                </div>
                <Link href="/album">View Album <ArrowRight size={13} /></Link>
              </div>

              <div className="mw-artist-release-grid">
                <Link href="/album" className="mw-artist-card">
                  <div className="mw-artist-art">
                    <Image src={COVER} alt="BECALIVE" fill unoptimized sizes="250px" />
                  </div>
                  <h3>BECALIVE</h3>
                  <p>Original creation</p>
                </Link>
                {MODES.slice(0, 3).map(mode => (
                  <button className="mw-artist-card" key={mode.id}
                    onClick={() => playMode(mode.id)}>
                    <div className="mw-artist-art">
                      <Image src={ARTIST_ARTWORK[mode.id] ?? COVER} alt="" fill unoptimized sizes="250px" />
                      <span className="mw-artist-card-play"><Play size={14} /></span>
                    </div>
                    <h3>{mode.title}</h3>
                    <p>BECALIVE Experience</p>
                  </button>
                ))}
              </div>
            </section>

            <section id="artist-popular">
              <div className="mw-artist-heading">
                <div>
                  <h2><Activity /> Featured Tracks</h2>
                  <p>One creation, many perspectives.</p>
                </div>
              </div>
              <div className="mw-artist-tracklist">
                {song && (
                  <div className="mw-artist-track">
                    <span>01</span>
                    <Image src={COVER} alt="" width={42} height={42} unoptimized />
                    <div><b>BECALIVE</b><small>MOON · Original Master</small></div>
                    <button onClick={() => toggleFavorite(song.id)} aria-label="Favorite BECALIVE">
                      <Heart size={17} fill={isFavorite(song.id) ? "currentColor" : "none"} />
                    </button>
                    <span>6:06</span>
                    <button onClick={play} aria-label={playing ? "Pause" : "Play"}>
                      {playing ? <Pause size={15} /> : <Play size={15} />}
                    </button>
                  </div>
                )}
                {MODES.slice(0, 4).map((mode, index) => (
                  <div className="mw-artist-track" key={mode.id}>
                    <span>{String(index + 2).padStart(2, "0")}</span>
                    <Image src={ARTIST_ARTWORK[mode.id] ?? COVER} alt="" width={42} height={42} unoptimized />
                    <div><b>{mode.title}</b><small>BECALIVE · MOON</small></div>
                    <button onClick={() => playMode(mode.id)} aria-label={`Play ${mode.title}`}>
                      <Play size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="mw-artist-aside">
            <section className="mw-artist-panel mw-artist-about" id="artist-about">
              <h2><Info size={18} /> About MOON</h2>
              <p>
                MOON is a music creator and developer exploring the relationship
                between sound, emotion, technology and humanity.
              </p>
              <p>
                Through BECALIVE and MoonWave, his vision is to create
                experiences that do more than entertain — experiences that
                remind us to be kind, connected and alive.
              </p>
              <div className="mw-artist-tags">
                {["Electronic", "Cinematic", "Spatial Audio", "Immersive", "Humanity"].map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>

            <section className="mw-artist-panel mw-artist-universe">
              <h2>The MOON Universe</h2>
              <p>A world of sound, feeling and human connection.</p>
              <div className="mw-artist-universe-stats">
                <span><Music2 /><b>1</b>Creation</span>
                <span><Headphones /><b>8</b>Dimensions</span>
                <span><Globe2 /><b>1</b>World</span>
              </div>
            </section>
          </aside>
        </div>

        <section id="artist-discography">
          <div className="mw-artist-heading">
            <div>
              <h2><Layers /> Discography</h2>
              <p>The beginning of a musical universe.</p>
            </div>
            <Link href="/album">View Album <ArrowRight size={13} /></Link>
          </div>
          <Link href="/album" className="mw-artist-discography">
            <Image src={COVER} alt="BECALIVE album cover" width={160} height={160} unoptimized />
            <div>
              <small>A CREATION FOR HUMANITY</small>
              <h2>BECALIVE</h2>
              <p>One original master · Eight sonic experiences</p>
              <span>Explore Album <ArrowRight size={14} /></span>
            </div>
          </Link>
        </section>

        <section id="artist-experiences">
          <div className="mw-artist-heading">
            <div>
              <h2><Headphones /> Eight Sonic Dimensions</h2>
              <p>Experience the same creation through different worlds.</p>
            </div>
            <Link href="/experiences">Explore All <ArrowRight size={13} /></Link>
          </div>
          <div className="mw-artist-modes">
            {MODES.map(mode => (
              <button key={mode.id}
                className={`mw-artist-card ${becaliveExperience.id === mode.id ? "selected" : ""}`}
                onClick={() => playMode(mode.id)}>
                <div className="mw-artist-art">
                  <Image src={ARTIST_ARTWORK[mode.id] ?? COVER} alt="" fill unoptimized sizes="200px" />
                  <span className="mw-artist-card-play"><Play size={14} /></span>
                </div>
                <h3>{mode.title}</h3>
                <p>BECALIVE</p>
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="mw-artist-heading">
            <div>
              <h2><Sparkles /> The Creative Philosophy</h2>
              <p>The principles behind MoonWave.</p>
            </div>
          </div>
          <div className="mw-artist-philosophy">
            {[
              { title: "Sound", copy: "Music beyond music", icon: AudioLines },
              { title: "Emotion", copy: "Every heartbeat matters", icon: Heart },
              { title: "Vision", copy: "Eight sonic dimensions", icon: Crown },
              { title: "Humanity", copy: "A creation for the world", icon: Globe2 }
            ].map(item => (
              <div key={item.title}>
                <item.icon size={26} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
