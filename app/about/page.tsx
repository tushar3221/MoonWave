"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  Search,
  Play,
  Infinity as InfinityIcon,
  Layers,
  Heart,
  Sparkles,
  Music2,
  Users,
  Globe,
} from "lucide-react";

import { useSearchContext } from "../components/search/SearchProvider";
import { usePlayer } from "../context/AudioProvider";
import "./about-reference.css";

const ASSETS = "/moonwave/assets/about-premium";

const principles = [
  {
    icon: InfinityIcon,
    title: "Music for Humanity",
    text: "Sound that unites and uplifts.",
  },
  {
    icon: Layers,
    title: "Beyond Listening",
    text: "Immersive sonic journeys.",
  },
  {
    icon: Heart,
    title: "Emotional Connection",
    text: "Music that feels human.",
  },
  {
    icon: Sparkles,
    title: "A Kinder Universe",
    text: "Where empathy echoes louder.",
  },
];

const milestones = [
  { icon: Music2, title: "8", text: "Sonic Dimensions" },
  { icon: Users, title: "One Creation", text: "Emotions Connected" },
  { icon: Globe, title: "A Global Vision", text: "Built on Kindness" },
];

export default function AboutPage() {
  const { openSearch } = useSearchContext();
  const { songs, playSong, selectBecalveExperience } = usePlayer();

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

  const handleSpatialQuick = () => {
    selectBecalveExperience("spatial-8d");
    const target =
      songs.find(
        (s) =>
          s.id === "becalive" ||
          s.title?.toLowerCase().includes("becalive")
      ) ?? songs[0];

    if (target) void playSong(target);
  };

  return (
    <main className="mw-about-page">
      <section className="mw-about-hero">
        <div className="mw-about-backdrop" />

        <header className="mw-about-toolbar">
          <button
            className="mw-about-search"
            onClick={openSearch}
          >
            <Search size={17} />
            <span>Search songs, artists, albums...</span>
            <kbd>⌘ K</kbd>
          </button>

          <div className="mw-about-utilities">
            <button
              onClick={handleSpatialQuick}
              aria-label="Spatial 8D Mode"
            >
              <Activity size={18} />
            </button>

            <button
              onClick={openSearch}
              aria-label="Quick Search"
            >
              <Bell size={18} />
            </button>

            <Link href="/becalive" aria-label="BECALIVE">
              <Image
                src="/moonwave/assets/cover.png"
                alt="BECALIVE"
                width={40}
                height={40}
                unoptimized
              />
            </Link>
          </div>
        </header>

        <div className="mw-about-hero-content">
          <div className="mw-about-intro">
            <div className="mw-about-eyebrow">
              ABOUT MOONWAVE
              <i />
            </div>

            <h1>
              The Vision Behind
              <br />
              BECALIVE &amp;
              <br />
              <span>MoonWave</span>
            </h1>

            <p>
              MoonWave is more than a platform — it&apos;s a movement.
              A universe where music connects hearts, inspires change
              and celebrates the human spirit.
            </p>

            <div className="mw-about-actions">
              <Link href="/our-message" className="mw-about-primary">
                <Play size={16} fill="currentColor" />
                Our Vision
              </Link>

              <Link href="/sonic-journey" className="mw-about-secondary">
                <ArrowRight size={18} />
                Our Journey
              </Link>
            </div>
          </div>

          <div className="mw-about-brand">
            <Image
              src={`${ASSETS}/logo.webp`}
              alt="MoonWave — Music Beyond Music"
              width={768}
              height={512}
              unoptimized
              priority
            />
          </div>
        </div>
      </section>

      <div className="mw-about-content">
        <section className="mw-about-principles">
          {principles.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={32} strokeWidth={1.5} />
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mw-about-story">
          <div className="mw-about-story-art">
            <Image
              src={`${ASSETS}/story.webp`}
              alt="MoonWave cosmic universe"
              fill
              sizes="(max-width: 760px) 100vw, 30vw"
              unoptimized
            />
          </div>

          <div className="mw-about-story-copy">
            <div className="mw-about-eyebrow">
              OUR STORY
              <i />
            </div>

            <h2>From a Song to a Universe</h2>

            <p>
              What began as a creative vision for <strong>BECALIVE</strong>
              {" "}evolved into MoonWave — a larger space for music,
              emotion, and human connection. Today, we build experiences
              that go beyond sound, where every track, album, and journey
              carries a deeper meaning.
            </p>
          </div>

          <div className="mw-about-milestones">
            {milestones.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={27} strokeWidth={1.5} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
