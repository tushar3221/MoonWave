"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AudioWaveform, Compass, Download, Heart, Info,
  ListMusic, Maximize2, MessageCircle, MoreHorizontal, Music2,
  Play, Search, Share2, X, Crown, Infinity, Headphones,
} from "lucide-react";
import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";
import type { Song } from "@/app/types/song";
import { getActiveLyricIndex } from "@/lib/lyrics/sync";
import { useSongLyrics } from "@/app/hooks/useSongLyrics";
import { getBecaliveLyricsNotice, BECALIVE_AUDIO_EXPERIENCES } from "@/app/player/becaliveAudioExperiences";
import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";
import { useSearchContext } from "@/app/components/search/SearchProvider";
import BecaliveExperienceSelector from "./BecaliveExperienceSelector";
import "./expanded-player-premium.css";
import UniversalPlayerDeck from "./UniversalPlayerDeck";

export interface ExpandedPlayerProps {
  open: boolean;
  song: Song;
  isPlaying: boolean;
  togglePlay: () => void;
  nextSong: () => void;
  previousSong: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  onClose: () => void;
}

type PanelTab = "lyrics" | "queue" | "about" | "visualizer";

export default function ExpandedPlayer({
  open, song, isPlaying,
  currentTime, duration, onSeek, onClose,
}: ExpandedPlayerProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>("lyrics");
  const [shareCopied, setShareCopied] = useState(false);
  const [showMoreNote, setShowMoreNote] = useState(false);
  const [showModes, setShowModes] = useState(false);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const activeLyricRef = useRef<HTMLButtonElement | null>(null);
  const spectrumRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const {
    spatialOrbit, toggleSpatialOrbit,
    becaliveExperience, queue, playSong, analyserRef,
  } = usePlayer();
  const { isFavorite, toggleFavorite, isDownloaded, toggleDownload } = useLibrary();
  const { openSearch } = useSearchContext();
  const { navigate } = useMoonWaveNavigation();

  const goHome = useCallback(() => {
    setShowMoreNote(false);
    setShowModes(false);

    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }

    onClose();
    navigate("/");
  }, [navigate, onClose]);

  useEffect(() => {
    if (!open) return;

    const handleHomeKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;

      if (
        target &&
        (
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable
        )
      ) return;

      if (event.key.toLowerCase() === "h") {
        event.preventDefault();
        event.stopImmediatePropagation();
        goHome();
      }
    };

    window.addEventListener("keydown", handleHomeKey, true);

    return () =>
      window.removeEventListener("keydown", handleHomeKey, true);
  }, [open, goHome]);

  const songId = song?.id || "becalive";
  const isBecalive = songId === "becalive";
  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const lyricsNotice = song?.id === "becalive" ? getBecaliveLyricsNotice(becaliveExperience.id) : null;
  const songLyrics = useSongLyrics(lyricsNotice ? undefined : song?.id, lyricsNotice ? [] : song?.lyrics ?? []);
  const liked = isFavorite(songId);
  const downloaded = isDownloaded(songId);
  const safeDuration = duration > 0 ? duration : song?.duration || 288;
  const clampedTime = Math.min(Math.max(currentTime || 0, 0), safeDuration);
  const activeLyricIdx = useMemo(
    () => getActiveLyricIndex(songLyrics, clampedTime),
    [songLyrics, clampedTime]
  );
  const upNext = useMemo(() => queue.filter(item => item.id !== songId), [queue, songId]);

  useEffect(() => {
    if (!open || activeTab !== "visualizer") return;
    let frame = 0;
    let bins = new Uint8Array(0);
    const render = () => {
      const analyser = analyserRef.current;
      const bars = spectrumRef.current?.children;
      if (analyser && bars && isPlaying) {
        if (bins.length !== analyser.frequencyBinCount) bins = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(bins);
        Array.from(bars).forEach((bar, i) => {
          const index = Math.min(bins.length - 1, Math.floor(Math.pow(i / Math.max(1, bars.length - 1), 2) * bins.length * .65));
          (bar as HTMLElement).style.transform = `scaleY(${Math.max(.035, (bins[index] || 0) / 255)})`;
        });
      } else if (bars) Array.from(bars).forEach(bar => { (bar as HTMLElement).style.transform = "scaleY(.035)"; });
      frame = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(frame);
  }, [open, activeTab, analyserRef, isPlaying]);

  // Keep synchronized lyrics centered during playback and fullscreen changes.
  useEffect(() => {
    if (!open || activeTab !== "lyrics" || activeLyricIdx < 0) return;

    const container = lyricsContainerRef.current;
    const activeLine = activeLyricRef.current;
    if (!container || !activeLine) return;

    const centerLine = (behavior: ScrollBehavior) => {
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
        behavior,
      });
    };

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    centerLine(reduced ? "auto" : "smooth");

    const observer = new ResizeObserver(() => centerLine("auto"));
    observer.observe(container);

    return () => observer.disconnect();
  }, [open, activeTab, activeLyricIdx]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (document.fullscreenElement) return;
        if (showMoreNote) setShowMoreNote(false);
        else if (showModes) setShowModes(false);
        else onClose();
      }
      if (event.key === "Tab") {
        const items = dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),summary'
        );
        const focusable = Array.from(items ?? []).filter(item => item.getClientRects().length > 0);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, showMoreNote, showModes]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => dialogRef.current?.focus({ preventScroll: true }));
    return () => {
      cancelAnimationFrame(frame);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const handleShare = async () => {
    try {
      if (!navigator.clipboard) return;
      await navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 1800);
    } catch {
      setShareCopied(false);
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      // Preserve the overlay if fullscreen permissions are unavailable.
    }
  };

  const closePlayer = () => {
    setShowMoreNote(false);
    setShowModes(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded music player"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mw-ep-premium"

          data-edition={isBecalive ? becaliveExperience.id : "master"}
          data-playing={isPlaying}
        >
          <header className="mw-ep-header">
            <div className="mw-ep-brand-group">
              <button type="button" className="mw-ep-back" onClick={goHome} aria-label="Return to Home">
                <span>H</span>
              </button>
              <Link href="/" onClick={closePlayer} className="mw-ep-brand" aria-label="MoonWave home">

<Image
  src="/moonwave/assets/sidebar-logo.png"
  alt=""
  width={110}
  height={68}
  unoptimized
  className="mw-ep-original-logo"
/>

                <span><strong>MoonWave</strong><small>MUSIC BEYOND MUSIC</small></span>

              </Link>
            </div>
            <button type="button" className="mw-ep-search-field" onClick={() => { closePlayer(); openSearch(); }}><Search size={19} /><span>Search MoonWave...</span><kbd>⌘ K</kbd></button>
            <div className="mw-ep-header-actions">
              <button type="button" aria-label={liked ? "Unlike" : "Like"} aria-pressed={liked} onClick={() => toggleFavorite(songId)}><Heart size={24} fill={liked ? "currentColor" : "none"} /></button>
              <div className="mw-ep-menu-anchor">
                <button type="button" aria-label="More options" aria-expanded={showMoreNote} onClick={() => { setShowMoreNote(v => !v); setShowModes(false); }}><MoreHorizontal size={25} /></button>
                {showMoreNote && (
                  <div className="mw-ep-menu">
                    <button type="button" onClick={() => { setShowMoreNote(false); setShowModes(true); }}><AudioWaveform size={17} /> Select sonic experience</button>
                    <button type="button" onClick={() => toggleDownload(songId)}><Download size={17} /> {downloaded ? "Remove download" : "Save download"}</button>
                    <button type="button" onClick={() => void handleShare()}><Share2 size={17} /> {shareCopied ? "Link copied" : "Share"}</button>
                    <button type="button" onClick={() => { closePlayer(); openSearch(); }}><Search size={17} /> Search</button>
                    <button type="button" onClick={closePlayer}><X size={17} /> Close player</button>
                  </div>
                )}
              </div>
              <button type="button" aria-label="Toggle fullscreen" onClick={() => void toggleFullscreen()}><Maximize2 size={22} /></button>
            </div>
          </header>

          <div className="mw-ep-track">
            <h1>{song?.title || "BECALIVE"}</h1>
            <p>A CREATION FOR HUMANITY</p>

            <div className="mw-ep-track-divider" aria-hidden="true" />
          </div>

          <section className="mw-ep-panel" aria-label="Expanded player content">
            <nav className="mw-ep-tabs" aria-label="Player sections">
              <button type="button" aria-pressed={activeTab === "lyrics"} onClick={() => setActiveTab("lyrics")}><Music2 size={20} /><span>Lyrics</span></button>
              <button type="button" aria-pressed={activeTab === "queue"} onClick={() => setActiveTab("queue")}><ListMusic size={20} /><span>Queue</span></button>
              <button type="button" aria-pressed={activeTab === "about"} onClick={() => setActiveTab("about")}><Info size={20} /><span>About</span></button>
              <button type="button" aria-pressed={activeTab === "visualizer"} onClick={() => setActiveTab("visualizer")}><AudioWaveform size={20} /><span>Visualiser</span></button>
            </nav>

            {activeTab === "lyrics" && (
              <div ref={lyricsContainerRef} className="mw-ep-lyrics" aria-label="Synchronized lyrics">
                {songLyrics.length > 0 ? songLyrics.map((line, index) => {
                  const isActive = index === activeLyricIdx;
                  const timed = typeof line.time === "number" && Number.isFinite(line.time);
                  return (
                    <div className="mw-ep-lyric-line" data-active={isActive} key={`${song.id}-${index}-${line.time ?? "untimed"}`}>
                      <button
                        ref={isActive ? activeLyricRef : undefined}
                        type="button"
                        onClick={() => { if (typeof line.time === "number") onSeek(line.time); }}
                        disabled={!timed}
                        aria-current={isActive ? "true" : undefined}
                      >{line.text}</button>
                    </div>
                  );
                }) : <p className="mw-ep-empty">{lyricsNotice ?? "Lyrics are not available for this track yet."}</p>}
              </div>
            )}

            {activeTab === "queue" && (
              <div className="mw-ep-tab-content">
                <h2>Now playing</h2>
                <div className="mw-ep-queue-item mw-ep-current"><Image src={identity.image} alt="" width={43} height={43} unoptimized /><span><strong>{song.title}</strong><small>{identity.label} · {song.artist}</small></span><AudioWaveform size={18} /></div>
                {isBecalive && <><h3>Choose an experience</h3>{[{ id: "master" as const, label: "Original Master" }, ...BECALIVE_AUDIO_EXPERIENCES].map(item => <button type="button" className="mw-ep-queue-item" aria-pressed={becaliveExperience.id === item.id} key={item.id} onClick={() => void playSong(song, item.id)}><Image src={identity.image} alt="" width={43} height={43} unoptimized /><span><strong>{item.label}</strong><small>Moon · BECALIVE</small></span><Play size={15} /></button>)}</>}
                {upNext.length > 0 && <h3>Up next</h3>}
                {upNext.map((item, index) => (
                  <button type="button" key={`${item.id}-${index}`} className="mw-ep-queue-item" onClick={() => void playSong(item)}>
                    <Image src={item.id === "becalive" ? "/covers/becalive-official.png" : item.image || "/covers/becalive-official.png"} alt="" width={43} height={43} unoptimized />
                    <span><strong>{item.title}</strong><small>{item.artist}</small></span><Play size={16} fill="currentColor" />
                  </button>
                ))}
              </div>
            )}

            {activeTab === "about" && (
              <div className="mw-ep-tab-content mw-ep-about">
                <h2>{song?.title || "BECALIVE"}</h2>
                <p>{song?.artist || "Moon"} · {identity.label}</p>
                {isBecalive && <p>{identity.description}</p>}
                <p>A Creation for Humanity</p><p>Experience Sound Beyond Time. Don’t treat each other like machines. A musical message about humanity, kindness and connection.</p><p>Independent · Pop / Electronic · {Math.floor(safeDuration / 60)}:{String(Math.floor(safeDuration % 60)).padStart(2, "0")}</p>
                <Link href="/our-message" onClick={closePlayer}>Our Message</Link>
              </div>
            )}

            {activeTab === "visualizer" && (
              <div className="mw-ep-tab-content mw-ep-visualiser">
                <div ref={spectrumRef} className="mw-ep-visualiser-bars" aria-hidden="true">
                  {Array.from({ length: 38 }, (_, i) => (
                    <span key={i} style={{ height: "100%", transform: "scaleY(.035)" }} />
                  ))}
                </div>
                <p>{isBecalive ? identity.description : spatialOrbit ? "Spatial 3D Orbit Active" : "Harmonic Field Ready"}</p>
                <button type="button" onClick={toggleSpatialOrbit} aria-pressed={spatialOrbit}>{spatialOrbit ? "Disable Spatial 3D" : "Enable Spatial 3D"}</button>
              </div>
            )}
          </section>

          <nav className="mw-ep-journey" aria-label="Discover BECALIVE">
            <Link href="/experiences" onClick={closePlayer}><Compass /><span>Explore<small>8 Experiences</small></span></Link>
            <Link href="/our-message" onClick={closePlayer}><Infinity /><span>The Message<small>Behind BECALIVE</small></span></Link>
            <button type="button" onClick={() => void playSong(song, "moonwave-signature")}><Crown /><span>MoonWave Signature<small>An Extended Experience</small></span></button>
            <button type="button" onClick={() => setShowModes(v => !v)}><Headphones /><span>Immersive Audio<small>Spatial · Instrumental · Live</small></span></button>
          </nav>
          {showModes && (
            <section className="mw-ep-modes" aria-label="Select sonic experience">
              <div><h2>Eight Sonic Experiences</h2><button type="button" aria-label="Close experiences" onClick={() => setShowModes(false)}><X size={19} /></button></div>
              <BecaliveExperienceSelector variant="compact" />
            </section>
          )}

          <UniversalPlayerDeck
            expanded
            onExpand={closePlayer}
            onOpenPanel={() => { setShowMoreNote(false); setShowModes(false); }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
