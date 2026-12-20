"use client";

import Link from "next/link";
import {
  Activity, ArrowRight, BookOpen, Heart,
  Users, Flower2, Infinity as InfinityIcon,
  Play, Pause, Search, AudioLines, Crosshair
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import "./message-reference.css";

const ASSETS = "/moonwave/assets/message-premium";

const PHILOSOPHY = [
  {
    title: "Feel Deeper",
    copy: "Music that reaches beyond the surface.",
    icon: Heart,
    image: "feel",
    color: "#ffad91"
  },
  {
    title: "Connect Brighter",
    copy: "Shared experiences that bring us closer.",
    icon: Users,
    image: "connect",
    color: "#a9e7ff"
  },
  {
    title: "Be Kinder",
    copy: "A reminder of empathy in a fast-moving world.",
    icon: Flower2,
    image: "kindness",
    color: "#ffd48a"
  },
  {
    title: "Stay Human",
    copy: "Because being human is the greatest experience of all.",
    icon: InfinityIcon,
    image: "human",
    color: "#ffdb88"
  }
];

export default function OurMessagePage() {
  const { openSearch } = useSearchContext();

  const {
    songs, currentSong, isPlaying,
    togglePlay, playSong,
    becaliveExperience
  } = usePlayer();

  const song = songs.find(s => s.id === "becalive");

  const playing = Boolean(
    song &&
    currentSong?.id === song.id &&
    isPlaying &&
    becaliveExperience.id === "moonwave-signature"
  );

  const feelMessage = () => {
    if (!song) return;

    if (playing) {
      void togglePlay();
      return;
    }

    if (currentSong?.id === song.id && becaliveExperience.id === "moonwave-signature") {
      if (!isPlaying) void togglePlay();
    } else {
      void playSong(song, "moonwave-signature");
    }
  };

  const spatial = () => {
    if (!song) return;

    if (currentSong?.id === song.id && becaliveExperience.id === "spatial-8d") {
      if (!isPlaying) void togglePlay();
    } else {
      void playSong(song, "spatial-8d");
    }
  };

  return (
    <main className="mw-message-page">

      <header className="mw-message-toolbar">
        <button onClick={openSearch} className="mw-message-search">
          <Search size={17} />
          <span>Search songs, artists, albums, or moods...</span>
          <kbd>⌘ K</kbd>
        </button>

        <button onClick={spatial} className="mw-message-spatial">
          <Activity size={18} /> SPATIAL
        </button>
      </header>

      <section className="mw-message-hero">

        <div className="mw-message-earth" />

        <div className="mw-message-intro">
          <div className="mw-message-eyebrow">
            <Heart size={23} />
            <span>OUR <b>MESSAGE</b></span>
          </div>

          <h1>
            We are Human.
            <br />
            We are <span>Alive.</span>
          </h1>

          <p>
            In a world of machines and algorithms, BECALIVE
            reminds us of what truly matters — our humanity,
            our kindness, our connection.
          </p>

          <div className="mw-message-actions">
            <button
              className="mw-message-primary"
              onClick={feelMessage}
              disabled={!song}
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
              {playing ? "Pause the Message" : "Feel the Message"}
            </button>

            <button
              onClick={() =>
                document.getElementById("message-philosophy")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <BookOpen size={18} /> Our Philosophy
            </button>
          </div>
        </div>

        <blockquote className="mw-message-quote">
          <span>“</span>
          <p>Let&apos;s choose kindness.</p>
          <p>Let&apos;s choose love.</p>
          <p>Let&apos;s choose to be human.</p>
          <footer>— MoonWave</footer>
        </blockquote>

      </section>

      <div className="mw-message-content">

        <section
          className="mw-message-philosophy"
          id="message-philosophy"
        >
          <div className="mw-message-heading">
            <AudioLines size={27} />
            <div>
              <h2>The BECALIVE Philosophy</h2>
              <p>Eight sonic dimensions. One human experience.</p>
            </div>
          </div>

          <div className="mw-message-grid">
            {PHILOSOPHY.map(item => (
              <article
                key={item.title}
                className="mw-message-card"
                style={{
                  backgroundImage:
                    `url("${ASSETS}/${item.image}.webp")`
                }}
              >
                <item.icon
                  size={28}
                  style={{ color: item.color }}
                />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <Link href="/becalive" className="mw-message-universe">
          <div>
            <h2>BECALIVE</h2>
            <p>EIGHT EXPERIENCES</p>
          </div>
          <span><Play size={19} /></span>
        </Link>

        <section className="mw-message-vision">
          <div className="mw-message-heading">
            <Crosshair size={27} />
            <div>
              <h2>Our Vision</h2>
              <p>
                A universe where music, emotion, and humanity
                exist in perfect harmony.
              </p>
            </div>
          </div>

          <Link href="/becalive">
            Explore BECALIVE <ArrowRight size={16} />
          </Link>
        </section>

      </div>
    </main>
  );
}
