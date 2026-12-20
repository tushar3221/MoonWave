"use client";


import { useState as usePremiumState } from "react";
import {
  Search as PremiumSearchIcon,
  AudioWaveform as PremiumWaveIcon,
  Compass as PremiumCompassIcon,
  MessageCircle as PremiumMessageIcon,
  MoreHorizontal as PremiumMoreIcon,
  ChevronDown as PremiumChevronIcon,
} from "lucide-react";
import { usePlayer as usePremiumPlayer } from "@/app/context/AudioProvider";
import { useSearchContext as usePremiumSearch } from "@/app/components/search/SearchProvider";
import "./now-playing-premium.css";

import { getActiveLyricIndex } from "@/lib/lyrics/sync";
import { useSongLyrics } from "@/app/hooks/useSongLyrics";
import { getBecaliveLyricsNotice } from "@/app/player/becaliveAudioExperiences";

import Image from "next/image";
import Link from "next/link";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Disc3,
  Heart,
  Info,
  ListMusic,
  Mic2,
  Play,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import { useLibrary } from "@/app/context/LibraryProvider";
import {
  BECALIVE_EXPERIENCES,
  BECALIVE_MASTER_EXPERIENCE,
  type BecalvePlaybackExperience,
} from "@/app/player/sonicEngine";

type PanelTab = "lyrics" | "queue" | "about";

export default function NowPlayingExact() {
  const { navigate } = useMoonWaveNavigation();
  const {
    songs,
    currentSong,
    currentTime,
    isPlaying,
    playSong,
    togglePlay,
    toggleLike,
    queue,
    becaliveExperience,
  } = usePlayer();
  const { isFavorite } = useLibrary();

  const [activeTab, setActiveTab] = useState<PanelTab>("lyrics");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const lyricRef = useRef<HTMLDivElement | null>(null);

  const activeSong = useMemo(() => {
    return (
      currentSong ??
      songs.find((s) => s.title?.toLowerCase().includes("becalive")) ??
      songs[0] ??
      null
    );
  }, [currentSong, songs]);

  const isLiked = activeSong ? isFavorite(activeSong.id) : false;

  const lyricsNotice = activeSong?.id === "becalive" ? getBecaliveLyricsNotice(becaliveExperience.id) : null;
  const songLyrics = useSongLyrics(lyricsNotice ? undefined : activeSong?.id, lyricsNotice ? [] : activeSong?.lyrics ?? []);

  // Press "H" to return to Home (/)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key.toLowerCase() === "h") {
        event.preventDefault();
        navigate("/");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate]);

  const handleSelectExp = (exp: BecalvePlaybackExperience) => {
    const track = songs.find((item) => item.id === "becalive");
    if (!track) return;
    if (currentSong?.id === track.id && becaliveExperience.id === exp.id) {
      if (!isPlaying) void togglePlay();
    } else {
      void playSong(track, exp.id);
    }
  };

  const lyricLines = useMemo(
    () =>
      songLyrics.map((item, idx) => ({
        section:
          item.section &&
          (idx === 0 || songLyrics[idx - 1]?.section !== item.section)
            ? item.section
            : "",
        line: item.text,
        time: item.time,
        bar: item.bar,
      })),
    [songLyrics]
  );

  const activeLyricIdx = useMemo(
    () => getActiveLyricIndex(songLyrics, currentTime),
    [songLyrics, currentTime]
  );

  useEffect(() => {
    if (activeTab !== "lyrics" || activeLyricIdx < 0) return;

    const container = lyricsContainerRef.current;
    const activeLine = lyricRef.current;
    if (!container || !activeLine) return;

    const containerRect = container.getBoundingClientRect();
    const lineRect = activeLine.getBoundingClientRect();

    const targetTop =
      container.scrollTop +
      lineRect.top -
      containerRect.top -
      container.clientHeight / 2 +
      lineRect.height / 2;

    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    });
  }, [activeLyricIdx, activeTab]);

  const upNextList = useMemo(() => {
    const fromQueue = queue.filter((s) => s.id !== activeSong?.id);
    if (fromQueue.length > 0) return fromQueue.slice(0, 3);
    return songs.filter((s) => s.id !== activeSong?.id).slice(0, 3);
  }, [queue, songs, activeSong]);

  // MoonWave reference-only controls; retain the original player and lyric hooks.
  const { openSearch: premiumOpenSearch } = usePremiumSearch();
  const { seek: premiumSeek } = usePremiumPlayer();
  const [premiumModesOpen, setPremiumModesOpen] = usePremiumState(false);
  const [premiumMenuOpen, setPremiumMenuOpen] = usePremiumState(false);
  const [premiumVisualiser, setPremiumVisualiser] = usePremiumState(false);
  const premiumSelectTab = (tab: "lyrics" | "queue" | "about") => {
    setPremiumVisualiser(false);
    setActiveTab(tab);
  };

  if (!activeSong) {
    return (
      <div className="flex min-h-[540px] items-center justify-center bg-[#04030e] text-white/60">
        Your MoonWave listening session will appear here.
      </div>
    );
  }

  return (
    <section className="mw-np-premium" data-playing={isPlaying}>
      <header className="mw-np-header">
        <div className="mw-np-brand-group">
          <Link href="/" prefetch title="Press H to go Home" aria-label="Home (H)" className="mw-np-home">
            <ArrowLeft size={16} /><kbd>H</kbd>
          </Link>
          <Link href="/" className="mw-np-brand" aria-label="MoonWave Home">
            <Image src="/moonwave/assets/sidebar-logo.png" alt="" width={92} height={46} unoptimized />
            <span><strong>MoonWave</strong><small>MUSIC BEYOND MUSIC</small></span>
          </Link>
        </div>
        <button type="button" className="mw-np-search" onClick={premiumOpenSearch}>
          <PremiumSearchIcon size={19} />
          <span>Search songs, artists, albums, playlists...</span><kbd>⌘ K</kbd>
        </button>
        <div className="mw-np-header-tools">
          <div className="mw-np-popover-anchor">
            <button type="button" className="mw-np-spatial" aria-expanded={premiumModesOpen} onClick={() => { setPremiumModesOpen(v => !v); setPremiumMenuOpen(false); }}>
              <PremiumWaveIcon size={19} /> <span>SPATIAL</span>
            </button>
            {premiumModesOpen && (
              <div className="mw-np-popover" aria-label="Select sonic experience">
                {[BECALIVE_MASTER_EXPERIENCE, ...BECALIVE_EXPERIENCES].map(exp => (
                  <button type="button" key={exp.id}
                    aria-pressed={exp.id === becaliveExperience.id}
                    data-hovered={exp.id === hoveredId}
                    onMouseEnter={() => setHoveredId(exp.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => { handleSelectExp(exp); setPremiumModesOpen(false); setHoveredId(null); }}>
                    <span>{exp.label}</span><span>{exp.id === becaliveExperience.id ? "✓" : ""}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Link href="/becalive" className="mw-np-profile" aria-label="BECALIVE universe">
            <Image src={activeSong.id === "becalive" ? "/covers/becalive-official.png" : activeSong.image || "/covers/becalive-official.png"} alt="" width={42} height={42} unoptimized />
            <PremiumChevronIcon size={16} />
          </Link>
        </div>
      </header>

      <div className="mw-np-stage">
        <div className="mw-np-art-space" aria-hidden="true" />
        <div className="mw-np-panel">
          <div className="mw-np-status">
            <h1>NOW PLAYING <span>·</span> {becaliveExperience.shortLabel}</h1>
            <div className="mw-np-song-tools">
              <button type="button" className="mw-np-circle" onClick={() => toggleLike(activeSong)} aria-label={isLiked ? "Unlike song" : "Like song"} aria-pressed={isLiked}>
                <Heart size={21} fill={isLiked ? "currentColor" : "none"} />
              </button>
              <div className="mw-np-popover-anchor">
                <button type="button" className="mw-np-circle" aria-label="More actions" aria-expanded={premiumMenuOpen} onClick={() => { setPremiumMenuOpen(v => !v); setPremiumModesOpen(false); }}>
                  <PremiumMoreIcon size={21} />
                </button>
                {premiumMenuOpen && (
                  <div className="mw-np-popover">
                    <button type="button" onClick={() => { premiumSelectTab("queue"); setPremiumMenuOpen(false); }}>View queue</button>
                    <Link href="/album" onClick={() => setPremiumMenuOpen(false)}>View album</Link>
                    <Link href="/artist" onClick={() => setPremiumMenuOpen(false)}>View artist</Link>
                    <Link href="/experiences" onClick={() => setPremiumMenuOpen(false)}>All experiences</Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          <nav className="mw-np-tabs" aria-label="Now Playing sections">
            <button type="button" aria-pressed={!premiumVisualiser && activeTab === "lyrics"} onClick={() => premiumSelectTab("lyrics")}><Mic2 size={19} /><span>Lyrics</span></button>
            <button type="button" aria-pressed={!premiumVisualiser && activeTab === "queue"} onClick={() => premiumSelectTab("queue")}><ListMusic size={19} /><span>Queue</span></button>
            <button type="button" aria-pressed={!premiumVisualiser && activeTab === "about"} onClick={() => premiumSelectTab("about")}><Info size={19} /><span>About</span></button>
            <button type="button" aria-pressed={premiumVisualiser} onClick={() => { setActiveTab("about"); setPremiumVisualiser(true); }}><PremiumWaveIcon size={19} /><span>Visualiser</span></button>
          </nav>

          {!premiumVisualiser && activeTab === "lyrics" && (
            <div ref={lyricsContainerRef} className="mw-np-lyrics" aria-label="Synchronized lyrics">
              {lyricLines.length > 0 ? lyricLines.map((item, idx) => {
                const focused = idx === activeLyricIdx;
                const timed = typeof item.time === "number" && Number.isFinite(item.time);
                return (
                  <div key={`${item.line}-${idx}`} ref={focused ? lyricRef : undefined} className="mw-np-lyric-line" data-active={focused}>
                    {item.section && <span className="mw-np-sr-only">{item.section}</span>}
                    {timed ? (
                      <button type="button" onClick={() => premiumSeek(item.time as number)} aria-current={focused ? "true" : undefined}>{item.line}</button>
                    ) : <p>{item.line}</p>}
                  </div>
                );
              }) : <p className="mw-np-empty">{lyricsNotice ?? "Lyrics are not available for this track yet."}</p>}
            </div>
          )}

          {!premiumVisualiser && activeTab === "queue" && (
            <div className="mw-np-tab-content">
              <h2>Up Next</h2>
              {upNextList.length === 0 && <p className="mw-np-empty">Your queue is empty.</p>}
              {upNextList.map((song, idx) => (
                <button key={song.id} type="button" className="mw-np-queue-row" onClick={() => void playSong(song)}>
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  <Image src={song.id === "becalive" ? "/covers/becalive-official.png" : song.image || "/covers/becalive-official.png"} alt="" width={46} height={46} unoptimized />
                  <span><strong>{song.title}</strong><small>{song.artist}</small></span><Play size={16} fill="currentColor" />
                </button>
              ))}
            </div>
          )}

          {!premiumVisualiser && activeTab === "about" && (
            <div className="mw-np-tab-content mw-np-about">
              <Disc3 size={30} />
              <h2>{activeSong.title}</h2>
              <p>{activeSong.artist} · {becaliveExperience.label}</p>
              <p>{becaliveExperience.tagline}</p>
              <Link href="/our-message">Discover our message</Link>
            </div>
          )}

          {premiumVisualiser && (
            <div className="mw-np-tab-content mw-np-visualiser">
              <div className="mw-np-visualiser-bars" aria-hidden="true">
                {Array.from({ length: 39 }, (_, i) => (
                  <span key={i} style={{ animationDelay: `${-i * .067}s`, height: `${18 + 76 * Math.abs(Math.sin(i * .34))}%` }} />
                ))}
              </div>
              <p>{isPlaying ? "Playing" : "Paused"} · {becaliveExperience.shortLabel}</p>
            </div>
          )}

          <div className="mw-np-actions">
            <Link href="/experiences"><PremiumCompassIcon size={21} /> Explore Experiences</Link>
            <span aria-hidden="true" />
            <Link href="/our-message"><PremiumMessageIcon size={21} /> Our Message</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
