"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, AudioWaveform, Compass, Download, Headphones, Heart, Info,
  ListMusic, Maximize2, MessageCircle, MoreHorizontal, Music2,
  Pause, Play, Repeat, Repeat1, Search, Share2, Shuffle, SkipBack,
  SkipForward, Volume2, VolumeX, Waves, X,
} from "lucide-react";
import type { CSSProperties } from "react";
import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";
import type { Song } from "@/app/types/song";
import { getActiveLyricIndex } from "@/lib/lyrics/sync";
import { useSongLyrics } from "@/app/hooks/useSongLyrics";
import { getBecaliveLyricsNotice } from "@/app/player/becaliveAudioExperiences";
import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";
import { useSearchContext } from "@/app/components/search/SearchProvider";
import BecaliveExperienceSelector from "./BecaliveExperienceSelector";
import "./expanded-player-premium.css";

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

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function ExpandedPlayer({
  open, song, isPlaying, togglePlay, nextSong, previousSong,
  currentTime, duration, onSeek, onClose,
}: ExpandedPlayerProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>("lyrics");
  const [shareCopied, setShareCopied] = useState(false);
  const [showMoreNote, setShowMoreNote] = useState(false);
  const [showModes, setShowModes] = useState(false);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const activeLyricRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastVolume = useRef(0.8);

  const {
    shuffle, toggleShuffle, repeatMode, toggleRepeat,
    volume, setVolume, spatialOrbit, toggleSpatialOrbit,
    becaliveExperience, queue, playSong,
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
  const accent = isBecalive ? identity.accent : "#e6c38a";

  const identityStyle = {
    "--ep-accent": accent,
    "--ep-cover-filter": isBecalive ? identity.filter : "none",
  } as CSSProperties;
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
  const pct = useMemo(
    () => Math.min(100, Math.max(0, (clampedTime / safeDuration) * 100)),
    [clampedTime, safeDuration]
  );
  const upNext = useMemo(() => queue.filter(item => item.id !== songId), [queue, songId]);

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

  const cover = song?.id === "becalive" ? "/covers/becalive-official.png" : song?.image || "/covers/becalive-official.png";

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
                <ArrowLeft size={22} />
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
            <div className="mw-ep-track-links">
              <Link href="/experiences" onClick={closePlayer}><Compass size={37} strokeWidth={1.5} /><span>Explore<br />Experiences</span></Link>
              <i aria-hidden="true" />
              <Link href="/our-message" onClick={closePlayer}><MessageCircle size={37} strokeWidth={1.5} /><span>Our<br />Message</span></Link>
            </div>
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
                <h2>Up Next</h2>
                {upNext.length === 0 && <p className="mw-ep-empty">Your queue is empty.</p>}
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
                <p>{song?.artist || "Moon Gupta"} · {identity.label}</p>
                {isBecalive && <p>{identity.description}</p>}
                <p>A musical message about humanity, kindness and connection.</p>
                <Link href="/our-message" onClick={closePlayer}>Our Message</Link>
              </div>
            )}

            {activeTab === "visualizer" && (
              <div className="mw-ep-tab-content mw-ep-visualiser">
                <div className="mw-ep-visualiser-bars" aria-hidden="true">
                  {Array.from({ length: 38 }, (_, i) => (
                    <span key={i} style={{ height: `${20 + 78 * Math.abs(Math.sin(i * .35))}%`, animationDelay: `${-i * .06}s` }} />
                  ))}
                </div>
                <p>{isBecalive ? identity.description : spatialOrbit ? "Spatial 3D Orbit Active" : "Harmonic Field Ready"}</p>
                <button type="button" onClick={toggleSpatialOrbit} aria-pressed={spatialOrbit}>{spatialOrbit ? "Disable Spatial 3D" : "Enable Spatial 3D"}</button>
              </div>
            )}
          </section>

          {showModes && (
            <section className="mw-ep-modes" aria-label="Select sonic experience">
              <div><h2>Eight Sonic Experiences</h2><button type="button" aria-label="Close experiences" onClick={() => setShowModes(false)}><X size={19} /></button></div>
              <BecaliveExperienceSelector variant="compact" />
            </section>
          )}

          <footer className="mw-ep-footer" style={identityStyle}>
            <div className="mw-ep-footer-track">
              <Image
                src={cover}
                alt={song?.title || "BECALIVE"}
                width={78}
                height={78}
                unoptimized
                style={{ filter: isBecalive ? identity.filter : "none" }}
              />
              <div><strong>{song?.title || "BECALIVE"}</strong><small>{isBecalive ? identity.label : song?.artist}</small>
                {isBecalive && (
                  <span className="mw-ep-footer-description">
                    {identity.description}
                  </span>
                )}</div>

              <button type="button" onClick={() => toggleFavorite(songId)} aria-label={liked ? "Unlike" : "Like"} aria-pressed={liked}><Heart size={25} fill={liked ? "currentColor" : "none"} /></button>
            </div>

            <div className="mw-ep-transport">
              <div className="mw-ep-transport-buttons">
                <button type="button" onClick={toggleShuffle} aria-label="Shuffle" aria-pressed={shuffle}><Shuffle size={23} /></button>
                <button type="button" onClick={previousSong} aria-label="Previous"><SkipBack size={25} fill="currentColor" /></button>
                <button className="mw-ep-play" type="button" onClick={togglePlay} aria-label={isPlaying ? "Pause" : "Play"}>{isPlaying ? <Pause size={29} fill="currentColor" /> : <Play size={29} fill="currentColor" />}</button>
                <button type="button" onClick={nextSong} aria-label="Next"><SkipForward size={25} fill="currentColor" /></button>
                <button type="button" onClick={toggleRepeat} aria-label="Repeat" aria-pressed={repeatMode !== "off"}>{repeatMode === "one" ? <Repeat1 size={23} /> : <Repeat size={23} />}</button>
              </div>
              <div className="mw-ep-timeline">
                <span>{formatClock(clampedTime)}</span>
                <div className="mw-ep-progress">
                  <div className="mw-ep-progress-rail" />
                  <div className="mw-ep-progress-fill" style={{ width: `${pct}%` }} />
                  <span className="mw-ep-progress-thumb" style={{ left: `${pct}%` }} aria-hidden="true" />
                  <input type="range" min={0} max={safeDuration} step={0.5} value={clampedTime} onChange={e => onSeek(Number(e.target.value))} aria-label="Seek" />
                </div>
                <span>{formatClock(safeDuration)}</span>
              </div>
            </div>

            <div className="mw-ep-sound">
              <button type="button" aria-label="Toggle spatial audio" aria-pressed={spatialOrbit} title="Spatial audio" onClick={toggleSpatialOrbit}><Headphones size={24} /></button>
              <button type="button" className="mw-ep-sonic" aria-label="Select sonic experience" aria-expanded={showModes} onClick={() => { setShowModes(v => !v); setShowMoreNote(false); }}><Waves size={49} strokeWidth={1.25} /></button>
              <button type="button" aria-label={volume > 0 ? "Mute" : "Unmute"} onClick={() => { if (volume > 0) { lastVolume.current = volume; setVolume(0); } else setVolume(lastVolume.current); }}>{volume === 0 ? <VolumeX size={24} /> : <Volume2 size={24} />}</button>
              <div className="mw-ep-volume">
                <input type="range" min={0} max={1} step={0.01} value={volume} onChange={e => setVolume(Number(e.target.value))} aria-label="Volume" />
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <button type="button" aria-label="Fullscreen" onClick={() => void toggleFullscreen()}><Maximize2 size={18} /></button>
            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
