"use client";

import Image from "next/image";
import "./home-reference.css";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import {
  Activity,
  ArrowRight,
  Command,
  Pause,
  Play,
  Search,
  Sparkles,
} from "lucide-react";

import { useSearchContext } from "./components/search/SearchProvider";
import { usePlayer } from "./context/AudioProvider";
import {
  BECALIVE_EXPERIENCES,
  type BecalveExperienceId,
} from "./player/sonicEngine";

const EXPERIENCE_ART: Record<BecalveExperienceId, string> = {
  original: "card-01.png",
  "spatial-8d": "card-02.png",
  instrumental: "card-03.png",
  live: "card-04.png",
  remix: "card-05.png",
  vocal: "card-06.png",
  atmospheric: "card-07.png",
  "moonwave-signature": "card-08.png",
};

const EIGHT_EXPERIENCES = BECALIVE_EXPERIENCES.map(
  (experience) => ({
    num: String(experience.number).padStart(2, "0"),
    mode: experience.id,
    title: experience.label,
    subtitle: experience.focus,
    art: `/moonwave/assets/home-clean/${EXPERIENCE_ART[experience.id]}`,

  })
);

export default function HomePage() {
  const { openSearch } = useSearchContext();
  const {
    songs,
    currentSong,
    isPlaying,
    playSong,
    togglePlay,
    becaliveExperience,
  } = usePlayer();

  const becaliveSong = useMemo(() => {
    return (
      songs.find(
        (s) =>
          s.id === "becalive" ||
          s.title?.toLowerCase().includes("becalive") ||
          s.album?.toLowerCase().includes("becalive")
      ) ??
      currentSong ??
      songs[0] ??
      null
    );
  }, [songs, currentSong]);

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
        openSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  const handleTriggerExperience = (mode: BecalveExperienceId) => {
    if (becaliveSong) {
      if (currentSong?.id === becaliveSong.id && becaliveExperience.id === mode) void togglePlay();
      else void playSong(becaliveSong, mode);
    } else {
      void togglePlay();
    }
  };

  const handleHeroPlay = () => {
    if (!becaliveSong) {
      void togglePlay();
      return;
    }
    if (currentSong?.id === becaliveSong.id && becaliveExperience.id === "master") {
      void togglePlay();
    } else {
      void playSong(becaliveSong);
    }
  };

  const isHeroPlaying = Boolean(
    isPlaying && becaliveSong && currentSong?.id === becaliveSong.id && becaliveExperience.id === "master"
  );

  return (
    <div className="mw-reference-home">
      <header className="mw-ref-header">
        <div className="mw-mobile-home-brand" aria-label="MoonWave — Music beyond music">
          <span className="mw-universe-logo" aria-hidden="true" />
          <div><strong>MoonWave</strong><small>Music beyond music</small></div>
        </div>
        <button className="mw-ref-search" onClick={openSearch}><Search size={19}/><span>Search the BECALIVE universe...</span><kbd>⌘ K</kbd></button>
        <div className="mw-ref-tools">
          <button aria-label="Spatial 8D" onClick={() => handleTriggerExperience("spatial-8d")}><Activity size={19}/></button>
          <button aria-label="Quick actions" onClick={openSearch}><Command size={18}/></button>
          <Link href="/becalive" aria-label="BECALIVE hub"><Image unoptimized width={44} height={44} src="/moonwave/assets/home-clean/profile.png" alt=""/></Link>
        </div>
      </header>
      <section className="mw-ref-hero">
        <div className="mw-ref-eyebrow">THE BECALIVE UNIVERSE</div>
        <h1>BECALIVE</h1>
        <div className="mw-ref-tag">A MESSAGE FOR THE WORLD</div>
        <p>One creation. Eight experiences.<br/>Unlimited emotions.</p>
        <div className="mw-ref-actions">
          <button onClick={handleHeroPlay}>{isHeroPlaying ? <Pause size={17}/> : <Play size={17} fill="currentColor"/>}{isHeroPlaying ? "Pause BECALIVE" : "Explore BECALIVE"}</button>
          <Link href="/experiences"><Sparkles size={18}/>Discover Experiences</Link>
        </div>
      </section>
      <section className="mw-ref-experiences">
        <div className="mw-ref-section-head"><Sparkles size={22}/><div><h2>Eight BECALIVE Experiences</h2><p>Explore the many dimensions of BECALIVE</p></div><Link href="/explore">View All <ArrowRight size={15}/></Link></div>
        <div className="mw-ref-grid">
          {EIGHT_EXPERIENCES.map(item => <button key={item.mode} aria-pressed={becaliveExperience.id === item.mode} onClick={() => handleTriggerExperience(item.mode)} className="mw-ref-card" data-mode={item.mode}><span className="mw-ref-artwork" aria-hidden="true" style={{backgroundImage:`url(${item.art})`}}/><span className="mw-ref-num">{item.num}</span><span className="mw-ref-card-copy"><strong>{item.title}</strong><small>{item.subtitle}</small></span><span className="mw-ref-play"><Play size={12} fill="currentColor"/></span></button>)}
        </div>
      </section>
      <section className="mw-ref-features">
        {[
          {art:"planet", title:"Step Into The Planet Stage", text:"An interactive journey through the BECALIVE universe.", href:"/now-playing", action:"Enter Stage"},
          {art:"wave", title:"Feel the Music in Every Dimension", text:"Adaptive audio. Infinite emotions.", href:"/explore", action:"Explore Features"},
          {art:"message", title:"Our Message", text:"For humanity. For a better tomorrow.", href:"/our-message", action:"Read More"},
        ].map(item => <article key={item.art} style={{backgroundImage:`url(/moonwave/assets/home-premium/${item.art}.png)`}}><div><h3>{item.title}</h3><p>{item.text}</p><Link href={item.href}>{item.action}<ArrowRight size={13}/></Link></div></article>)}
      </section>
    </div>
  );
}
