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
  Bell,
  Settings,
  Heart,
  Info,
  ListMusic,
  Check,
  VolumeX,
  Mic2,
  Play,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import SonicMatrixHUD from "@/app/components/player/SonicMatrixHUD";
import CanvasWave from "@/app/components/player/waveform/CanvasWave";
import { formatTime } from "@/app/utils/formatTime";
import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";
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
    duration,
    volume,
    muted,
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
  const silent = muted || volume === 0;
  const editions = [BECALIVE_MASTER_EXPERIENCE, ...BECALIVE_EXPERIENCES];
  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const cover = activeSong?.id === "becalive"
    ? identity.image
    : activeSong?.image || identity.image;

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
      containerRect.top;

    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [activeLyricIdx, activeTab, activeSong?.id, becaliveExperience.id, songLyrics.length]);

  const upNextList = useMemo(
    () => queue.filter((song) => song.id !== activeSong?.id),
    [queue, activeSong?.id]
  );

  // MoonWave reference-only controls; retain the original player and lyric hooks.
  const { openSearch: premiumOpenSearch } = usePremiumSearch();
  const { seek: premiumSeek } = usePremiumPlayer();
  const [premiumModesOpen, setPremiumModesOpen] = usePremiumState(false);
  const [premiumMenuOpen, setPremiumMenuOpen] = usePremiumState(false);
  const [premiumVisualiser, setPremiumVisualiser] = usePremiumState(false);
  const [headerPopup, setHeaderPopup] = useState<"status" | "settings" | null>(null);

  const toggleHeaderPopup = (panel: "status" | "settings") => {
    setHeaderPopup(value => value === panel ? null : panel);
    setPremiumModesOpen(false);
    setPremiumMenuOpen(false);
  };

  useEffect(() => {
    const closePopovers = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHeaderPopup(null);
        setPremiumModesOpen(false);
        setPremiumMenuOpen(false);
      }
    };
    window.addEventListener("keydown", closePopovers);
    return () => window.removeEventListener("keydown", closePopovers);
  }, [setPremiumMenuOpen, setPremiumModesOpen]);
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
    <section className="mw-np-premium mw-np-gold-stage" data-playing={isPlaying}>
      <header className="mw-np-header">
        <div className="mw-np-brand-group">
          <Link href="/" className="mw-np-brand" aria-label="MoonWave Home">
            <span className="mw-np-brand-mark" aria-hidden="true" />
            <span><strong>MoonWave</strong><small>MUSIC BEYOND MUSIC</small></span>
          </Link>
          <Link href="/" prefetch title="Press H to go Home" aria-label="Home (H)" className="mw-np-home">
            <kbd>H</kbd>
          </Link>
        </div>
        <button type="button" className="mw-np-search" onClick={premiumOpenSearch}>
          <PremiumSearchIcon size={19} />
          <span>Search songs, artists, albums, playlists...</span><kbd>⌘ K</kbd>
        </button>
        <div className="mw-np-header-tools">
          <div className="mw-np-popover-anchor">
            <button type="button" className="mw-np-spatial" aria-expanded={premiumModesOpen} onClick={() => { setPremiumModesOpen(v => !v); setPremiumMenuOpen(false); setHeaderPopup(null); }}>
              <PremiumWaveIcon size={19} /> <span>SPATIAL</span>
            </button>
            {premiumModesOpen && (
              <div className="mw-np-popover" aria-label="Select sonic experience">
                {editions.map(exp => (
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
          <div className="mw-np-popover-anchor mw-np-listening-tool">
            <button type="button" className="mw-np-header-icon" aria-label="Listening status" aria-expanded={headerPopup === "status"} onClick={() => toggleHeaderPopup("status")}>
              <Bell size={23} />
              {isPlaying && <span className="mw-np-status-dot" aria-hidden="true" />}
            </button>
            {headerPopup === "status" && (
              <div className="mw-np-popover mw-np-listening-status" role="status">
                <strong>{isPlaying ? "Now playing" : "Playback paused"}</strong>
                <p>{activeSong.title} · {becaliveExperience.label}</p>
              </div>
            )}
          </div>
          <div className="mw-np-popover-anchor mw-np-settings-tool">
            <button type="button" className="mw-np-header-icon" aria-label="Sonic settings" aria-expanded={headerPopup === "settings"} onClick={() => toggleHeaderPopup("settings")}>
              <Settings size={25} />
            </button>
            {headerPopup === "settings" && (
              <div className="mw-np-settings-panel">
                <SonicMatrixHUD variant="popover" onClose={() => setHeaderPopup(null)} />
              </div>
            )}
          </div>
          <Link href="/becalive" className="mw-np-profile" aria-label="BECALIVE universe">
            <Image src={cover} alt="" width={42} height={42} unoptimized />
            <PremiumChevronIcon size={16} />
          </Link>
        </div>
      </header>

      <div className="mw-np-stage">
        <div className="mw-np-art-space">
          <div className="mw-np-cover">
            <Image
              src={cover}
              alt={`${activeSong.title} cover artwork`}
              sizes="(min-width: 1100px) 24vw, 65vw"
              fill
              priority
              unoptimized
              style={{ objectFit: "contain", filter: activeSong.id === "becalive" ? identity.filter : undefined }}
            />
          </div>
        </div>
        <div className="mw-np-panel">
          <div className="mw-np-status">
            <h1>NOW PLAYING <span>·</span> {becaliveExperience.shortLabel}</h1>
            <div className="mw-np-song-tools">
              <button type="button" className="mw-np-circle" onClick={() => toggleLike(activeSong)} aria-label={isLiked ? "Unlike song" : "Like song"} aria-pressed={isLiked}>
                <Heart size={21} fill={isLiked ? "currentColor" : "none"} />
              </button>
              <div className="mw-np-popover-anchor">
                <button type="button" className="mw-np-circle" aria-label="More actions" aria-expanded={premiumMenuOpen} onClick={() => { setPremiumMenuOpen(v => !v); setPremiumModesOpen(false); setHeaderPopup(null); }}>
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

          {!premiumVisualiser && activeTab === "lyrics" && (
            <div ref={lyricsContainerRef} className="mw-np-lyrics" aria-label="Synchronized lyrics">
              {lyricLines.length > 0 ? lyricLines.map((item, idx) => {
                const focused = idx === activeLyricIdx;
                const timed = typeof item.time === "number" && Number.isFinite(item.time);
                return (
                  <div key={`${item.line}-${idx}`} ref={focused ? lyricRef : undefined} className="mw-np-lyric-line" data-active={focused} data-long={item.line.length > 22} data-very-long={item.line.length > 44}>
                    {item.section && <span className="mw-np-sr-only">{item.section}</span>}
                    {timed ? (
                      <button type="button" onClick={() => premiumSeek(item.time as number)} aria-current={focused ? "true" : undefined}>{item.line}</button>
                    ) : <p>{item.line}</p>}
                    {focused && (
                      <div className="mw-np-lyric-flare" aria-hidden="true">
                        <CanvasWave variant="ribbon" primaryColor="#ffd688" secondaryColor="#f5ad55" />
                      </div>
                    )}
                  </div>
                );
              }) : <p className="mw-np-empty">{lyricsNotice ?? "Lyrics are not available for this track yet."}</p>}
            </div>
          )}

          {!premiumVisualiser && activeTab === "queue" && (
            <div className="mw-np-tab-content mw-np-queue">
              <div className="mw-np-queue-heading">
                <h2>{activeSong.id === "becalive" ? "Sonic Editions" : "Your Queue"}</h2>
                <span>{activeSong.id === "becalive" ? `${editions.length} editions` : `${upNextList.length} queued`}</span>
              </div>
              {activeSong.id === "becalive" && (
                <div className="mw-np-edition-list">
                  {editions.map((exp) => {
                    const selected = exp.id === becaliveExperience.id;
                    const visual = getBecalivePlayerIdentity(exp.id);
                    return (
                      <button type="button" key={exp.id} className="mw-np-queue-row mw-np-edition-row"
                        aria-current={selected ? "true" : undefined}
                        onClick={() => handleSelectExp(exp)}>
                        <span className="mw-np-queue-number">{String(exp.number + 1).padStart(2, "0")}</span>
                        <Image src={visual.image} alt="" width={40} height={40} unoptimized style={{ filter: visual.filter }} />
                        <span><strong>{exp.label}</strong><small>{selected ? (isPlaying ? "Playing" : "Selected") : exp.focus}</small></span>
                        {selected ? <Check size={17} /> : <Play size={15} fill="currentColor" />}
                      </button>
                    );
                  })}
                </div>
              )}
              {upNextList.length > 0 && (
                <>
                  <h3 className="mw-np-queued-heading">Queued songs</h3>
                  {upNextList.map((song, idx) => (
                    <button key={`${song.id}-${idx}`} type="button" className="mw-np-queue-row" onClick={() => void playSong(song)}>
                      <span className="mw-np-queue-number">{String(idx + 1).padStart(2, "0")}</span>
                      <Image src={song.image || cover} alt="" width={40} height={40} unoptimized />
                      <span><strong>{song.title}</strong><small>{song.artist}</small></span><Play size={15} fill="currentColor" />
                    </button>
                  ))}
                </>
              )}
              {upNextList.length === 0 && activeSong.id !== "becalive" && <p className="mw-np-empty">No additional songs in the queue.</p>}
            </div>
          )}

          {!premiumVisualiser && activeTab === "about" && (
            <div className="mw-np-tab-content mw-np-about">
              <h2>{activeSong.title}</h2>
              <p className="mw-np-about-credit">{activeSong.artist} <span>·</span> {becaliveExperience.label}</p>
              <div className="mw-np-about-rule" aria-hidden="true" />
              <p className="mw-np-about-message">{activeSong.id === "becalive" ? "A creation for humanity. A message of kindness, love and human connection." : becaliveExperience.tagline}</p>
              <p className="mw-np-about-meta">{formatTime(duration)} <span>·</span> {becaliveExperience.label}</p>
            </div>
          )}

          {premiumVisualiser && (
            <div className="mw-np-tab-content mw-np-visualiser">
              <div className="mw-np-live-wave" aria-hidden="true">
                <CanvasWave variant="orbital" primaryColor="#ffda9e" secondaryColor="#b67aff" />
              </div>
              <p className="mw-np-visualiser-state">
                {silent && <VolumeX size={15} />}
                {silent ? "Muted · Raise volume to see the live spectrum" : isPlaying ? "Audio spectrum" : "Paused · Visualiser on standby"}
              </p>
            </div>
          )}

          <nav className="mw-np-tabs" aria-label="Now Playing sections">
            <button type="button" aria-pressed={!premiumVisualiser && activeTab === "lyrics"} onClick={() => premiumSelectTab("lyrics")}><Mic2 size={19} /><span>Lyrics</span></button>
            <button type="button" aria-pressed={!premiumVisualiser && activeTab === "queue"} onClick={() => premiumSelectTab("queue")}><ListMusic size={19} /><span>Queue</span></button>
            <button type="button" aria-pressed={!premiumVisualiser && activeTab === "about"} onClick={() => premiumSelectTab("about")}><Info size={19} /><span>About</span></button>
            <button type="button" aria-pressed={premiumVisualiser} onClick={() => { setActiveTab("about"); setPremiumVisualiser(true); }}><PremiumWaveIcon size={19} /><span>Visualiser</span></button>
          </nav>

          <div className="mw-np-actions">
            <Link href="/experiences"><PremiumCompassIcon size={21} /> Explore Experiences</Link>
            <Link href="/our-message"><PremiumMessageIcon size={21} /> Our Message</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
