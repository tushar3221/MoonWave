"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  AudioWaveform, Headphones, Heart, ListMusic, Maximize2, Minimize2,
  MoreHorizontal, Pause, Play, Repeat1, Repeat2, Shuffle, SkipBack,
  SkipForward, Sliders, Volume2, VolumeX, X,
} from "lucide-react";
import { usePlayer } from "@/app/context/AudioProvider";
import { useLibrary } from "@/app/context/LibraryProvider";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import { getBecalivePlayerIdentity } from "@/app/player/becalivePlayerIdentity";
import { SONIC_PRESETS } from "@/app/player/sonicEngine";
import { formatTime } from "@/app/utils/formatTime";
import BecaliveExperienceSelector from "./BecaliveExperienceSelector";
import SonicMatrixHUD from "./SonicMatrixHUD";
import QueueDrawer from "./QueueDrawer";
import CanvasWave from "./waveform/CanvasWave";
import "./universal-player-deck.css";

type Panel = "tools" | "editions" | "sonic" | "queue";

interface Props {
  expanded?: boolean;
  onExpand: () => void;
  onOpenPanel?: () => void;
}

export default function UniversalPlayerDeck({
  expanded = false,
  onExpand,
  onOpenPanel,
}: Props) {
  const {
    currentSong, becaliveExperience, sonicMode, isPlaying, togglePlay,
    previousSong, nextSong, shuffle, repeatMode, toggleShuffle, toggleRepeat,
    currentTime, duration, seek, volume, muted, toggleMute, setVolume,
    spatialOrbit, toggleSpatialOrbit,
  } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();
  const { current } = useMoonWaveNavigation();

  // Route atmosphere is independent of the currently playing sonic edition.
  const surface = expanded
    ? "aurora"
    : current.view === "home"
      ? "home"
      : current.view === "our-message"
        ? "ember"
        : current.view === "artist" || current.view === "explore"
          ? "indigo"
          : current.view === "now-playing"
            ? "nocturne"
            : "cosmic";
  const waveColor = {
    home: "#a46aff",
    aurora: "#69bdcf",
    ember: "#d6ad72",
    indigo: "#9a99ec",
    nocturne: "#bc8bd5",
    cosmic: "#9882d0",
  }[surface];

  const [requestedPanel, setPanel] = useState<Panel | null>(null);
  const showDockQueue = !expanded && current.view !== "now-playing";
  const panel = !showDockQueue && requestedPanel === "queue" ? null : requestedPanel;
  const dockRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const toolsRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const lastAudibleVolume = useRef(0.8);

  const isBecalive = currentSong.id === "becalive";
  const identity = getBecalivePlayerIdentity(becaliveExperience.id);
  const preset = SONIC_PRESETS[sonicMode];
  const accent = isBecalive ? identity.accent : preset.accent;
  const edition = isBecalive ? identity.label : currentSong.album;
  const description = isBecalive ? identity.description : preset.label;
  const liked = isFavorite(currentSong.id);
  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
  const elapsed = Math.min(safeDuration, Math.max(0, Number.isFinite(currentTime) ? currentTime : 0));
  const progress = safeDuration > 0 ? (elapsed / safeDuration) * 100 : 0;
  const volumePercent = Math.round(Math.max(0, Math.min(1, volume)) * 100);
  const silent = muted || volumePercent === 0;

  const themeStyle = {
    "--mw-up-accent": accent,
    "--mw-up-progress": `${progress}%`,
    "--mw-up-volume": `${muted ? 0 : volumePercent}%`,
  } as CSSProperties;

  useEffect(() => {
    if (volume > 0) lastAudibleVolume.current = volume;
  }, [volume]);

  // Both routes and the expanded stage reserve the actual measured dock height.
  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const owner = expanded
      ? dock.closest<HTMLElement>(".mw-ep-premium")
      : document.documentElement;
    if (!owner) return;
    const property = expanded ? "--mw-expanded-player-clearance" : "--mw-player-clearance";
    const navigation = expanded
      ? null
      : document.querySelector<HTMLElement>(".mw-mobile-navigation");

    const updateClearance = () => {
      const height = dock.getBoundingClientRect().height
        + (navigation?.getBoundingClientRect().height ?? 0);
      owner.style.setProperty(property, `${Math.ceil(height)}px`);
    };

    const observer = new ResizeObserver(updateClearance);
    observer.observe(dock);
    if (navigation) observer.observe(navigation);
    updateClearance();
    window.addEventListener("resize", updateClearance);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateClearance);
      owner.style.removeProperty(property);
    };
  }, [expanded]);

  const closePanel = useCallback((restoreFocus = true) => {
    setPanel(null);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        const opener = openerRef.current;
        if (opener?.isConnected && opener.getClientRects().length) {
          opener.focus({ preventScroll: true });
        } else if (toolsRef.current?.getClientRects().length) {
          toolsRef.current.focus({ preventScroll: true });
        }
      });
    }
  }, []);

  const openPanel = (next: Panel, trigger: HTMLButtonElement) => {
    if (next === "queue" && !showDockQueue) return;
    if (panel === next) {
      closePanel(false);
      return;
    }
    openerRef.current = trigger;
    onOpenPanel?.();
    setPanel(next);
  };

  useEffect(() => {
    if (!panel) return;
    const frame = requestAnimationFrame(() => {
      if (panel === "editions" || panel === "sonic") {
        popupRef.current?.querySelector<HTMLElement>("button:not([disabled])")?.focus({ preventScroll: true });
      }
    });
    const onPointer = (event: PointerEvent) => {
      if (panel !== "queue" && event.target instanceof Node
          && !dockRef.current?.contains(event.target)) {
        closePanel(false);
      }
    };
    // Consume Escape before the expanded dialog can close underneath a popup.
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      closePanel();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onEscape, true);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onEscape, true);
    };
  }, [panel, closePanel]);

  const changeVolume = (value: number) => {
    setVolume(value);
    if (value > 0 && muted) toggleMute();
  };

  const handleMute = () => {
    if (volumePercent === 0) {
      setVolume(lastAudibleVolume.current);
      if (muted) toggleMute();
    } else {
      toggleMute();
    }
  };

  const trackContent = (
    <>
      <span className="mw-up-cover">
        <Image
          src={isBecalive ? identity.image : currentSong.image}
          alt={`${currentSong.title} artwork`}
          fill
          sizes="(max-width: 1099px) 50px, 96px"
          className="mw-up-cover-image"
          style={{ filter: isBecalive ? identity.filter : "none" }}
          unoptimized
        />
      </span>
      <span className="mw-up-track-copy">
        <strong className="mw-up-title">{currentSong.title}</strong>
        <span className="mw-up-artist">{currentSong.artist}</span>
        <span className="mw-up-edition" title={edition}>
          <AudioWaveform aria-hidden="true" />
          <span>{edition}</span>
        </span>
        <span className="mw-up-description" title={description}>{description}</span>
      </span>
    </>
  );

  const shuffleButton = (extra = "") => (
    <button type="button" className={`mw-up-control ${extra}`}
      onClick={toggleShuffle} aria-label="Toggle shuffle" aria-pressed={shuffle}
      title={shuffle ? "Shuffle on" : "Shuffle off"}>
      <Shuffle aria-hidden="true" />
    </button>
  );
  const previousButton = (extra = "") => (
    <button type="button" className={`mw-up-control mw-up-skip ${extra}`}
      onClick={previousSong} aria-label={isBecalive ? "Previous edition" : "Previous song"} title="Previous">
      <SkipBack fill="currentColor" aria-hidden="true" />
    </button>
  );
  const repeatButton = (extra = "") => (
    <button type="button" className={`mw-up-control ${extra}`}
      onClick={toggleRepeat} aria-label={`Repeat: ${repeatMode}`}
      aria-pressed={repeatMode !== "off"} title={`Repeat: ${repeatMode}`}>
      {repeatMode === "one" ? <Repeat1 aria-hidden="true" /> : <Repeat2 aria-hidden="true" />}
    </button>
  );

  const expandLabel = expanded ? "Close expanded player" : "Open expanded player";

  return (
    <>
      <div
        ref={dockRef}
        className={expanded ? "mw-universal-dock mw-up-expanded-dock" : "mw-bottom-player-dock mw-universal-dock"}
        data-expanded={expanded}
        data-surface={surface}
        data-playing={isPlaying}
        style={themeStyle}
      >
        <div className="mw-up-deck" role="region" aria-label="MoonWave playback controls">
          <div className="mw-up-edge-light" aria-hidden="true" />
          <div className="mw-up-horizon" aria-hidden="true" />

          {expanded ? (
            <div className="mw-up-track">{trackContent}</div>
          ) : (
            <button type="button" className="mw-up-track" onClick={onExpand}
              aria-label={`Expand player: ${currentSong.title}, ${edition}`}>
              {trackContent}
            </button>
          )}

          <div className="mw-up-transport">
            <div className="mw-up-transport-buttons">
              {shuffleButton("mw-up-compact-hidden")}
              {previousButton("mw-up-compact-hidden")}
              <button type="button" className="mw-up-play"
                aria-label={isPlaying ? "Pause" : "Play"}
                title={isPlaying ? "Pause" : "Play"}
                onClick={togglePlay}>
                <span className="mw-up-planet" aria-hidden="true" />
                <span className="mw-up-play-face" aria-hidden="true">
                  {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
                </span>
                <span className="mw-up-orbit" aria-hidden="true" />
              </button>
              <button type="button" className="mw-up-control mw-up-skip"
                onClick={nextSong} aria-label={isBecalive ? "Next edition" : "Next song"} title="Next">
                <SkipForward fill="currentColor" aria-hidden="true" />
              </button>
              {repeatButton("mw-up-compact-hidden")}
            </div>
            <div className="mw-up-progress">
              <span>{formatTime(elapsed)}</span>
              <input type="range" aria-label="Song progress"
                aria-valuetext={`${formatTime(elapsed)} of ${formatTime(safeDuration)}`}
                min={0} max={safeDuration || 1} step={0.01} value={elapsed}
                disabled={!safeDuration}
                onChange={(event) => seek(Number(event.target.value))}
                className="mw-up-range mw-up-seek" />
              <span>{formatTime(safeDuration)}</span>
            </div>
          </div>

          <div className="mw-up-tools">
            <button ref={toolsRef} type="button" className="mw-up-control mw-up-tools-trigger"
              aria-label="Player utilities" aria-expanded={panel === "tools"}
              title="Player utilities" onClick={(event) => openPanel("tools", event.currentTarget)}>
              <MoreHorizontal aria-hidden="true" />
            </button>
            {expanded && (
              <button type="button" className="mw-up-control mw-up-collapse-mobile"
                aria-label="Close expanded player" title="Close expanded player" onClick={onExpand}>
                <Minimize2 aria-hidden="true" />
              </button>
            )}
            <div className="mw-up-utilities" data-open={panel === "tools"}>
              <div className="mw-up-signal-bay">
                {isBecalive && (
                  <button type="button" className="mw-up-editions-button"
                    aria-label="BECALIVE audio experiences" aria-expanded={panel === "editions"}
                    title="Select audio edition" onClick={(event) => openPanel("editions", event.currentTarget)}>
                    <Headphones aria-hidden="true" />
                    <span className="mw-up-tools-label">Audio versions</span>
                  </button>
                )}
                <button type="button" className="mw-up-quantum"
                  aria-label="Open Sonic Matrix" aria-expanded={panel === "sonic"}
                  title={`Sonic Matrix · ${preset.label}`}
                  onClick={(event) => openPanel("sonic", event.currentTarget)}>
                  <span className="mw-up-quantum-icon"><Sliders aria-hidden="true" /></span>
                  <span className="mw-up-quantum-copy">
                    <span className="mw-up-quantum-heading">
                      <span>QUANTUM · {silent ? "MUTED" : isPlaying ? "LIVE" : "READY"}</span>
                      <span className="mw-up-preset">{preset.shortLabel}</span>
                    </span>
                    <span className="mw-up-wave" aria-hidden="true">
                      <CanvasWave primaryColor={waveColor} secondaryColor={accent} />
                    </span>
                  </span>
                  <span className="mw-up-tools-label">Sonic Matrix</span>
                </button>
              </div>
              <button type="button" className="mw-up-control mw-up-utility"
                aria-label={liked ? "Remove from favorites" : "Add to favorites"}
                aria-pressed={liked} title={liked ? "Remove from favorites" : "Add to favorites"}
                onClick={() => toggleFavorite(currentSong.id)}>
                <Heart fill={liked ? "currentColor" : "none"} aria-hidden="true" />
                <span className="mw-up-tools-label">{liked ? "Remove favorite" : "Save favorite"}</span>
              </button>
              <div className="mw-up-volume">
                <button type="button" className="mw-up-control mw-up-utility"
                  aria-label={silent ? "Unmute" : "Mute"} title={silent ? "Unmute" : "Mute"}
                  onClick={handleMute}>
                  {silent ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
                </button>
                <input type="range" min={0} max={100}
                  value={muted ? 0 : volumePercent}
                  aria-label="Volume" aria-valuetext={`${muted ? 0 : volumePercent}%`}
                  onChange={(event) => changeVolume(Number(event.target.value) / 100)}
                  className="mw-up-range mw-up-volume-range" />
                <span>{muted ? 0 : volumePercent}%</span>
              </div>
              {showDockQueue && (
              <button type="button" className="mw-up-control mw-up-utility"
                aria-label="Open queue" aria-expanded={panel === "queue"} title="Queue"
                onClick={(event) => openPanel("queue", event.currentTarget)}>
                <ListMusic aria-hidden="true" />
                <span className="mw-up-tools-label">Queue</span>
              </button>
              )}
              <button type="button" className="mw-up-control mw-up-utility"
                aria-label={expandLabel} title={expandLabel}
                onClick={() => { closePanel(false); onExpand(); }}>
                {expanded ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}
                <span className="mw-up-tools-label">{expanded ? "Collapse" : "Expand"}</span>
              </button>

              <div className="mw-up-extra-transport" role="group" aria-label="More playback controls">
                {previousButton()}
                {shuffleButton()}
                {repeatButton()}
                <button type="button" className="mw-up-control mw-up-spatial"
                  aria-label="Toggle spatial audio" aria-pressed={spatialOrbit}
                  title="Toggle spatial audio" onClick={toggleSpatialOrbit}>
                  <AudioWaveform aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {(panel === "editions" || panel === "sonic") && (
            <div ref={popupRef} className={`mw-up-popover mw-up-popover-${panel}`}
              role="group" aria-label={panel === "editions" ? "Audio editions" : "Sonic Matrix"}>
              {panel === "editions" ? (
                <>
                  <div className="mw-up-popover-header">
                    <strong>Select audio edition</strong>
                    <button type="button" className="mw-up-control mw-up-utility"
                      aria-label="Close audio editions" onClick={() => closePanel()}><X size={18} /></button>
                  </div>
                  <BecaliveExperienceSelector variant="compact" />
                </>
              ) : <SonicMatrixHUD variant="popover" onClose={() => closePanel()} />}
            </div>
          )}
        </div>
      </div>
      <QueueDrawer open={showDockQueue && panel === "queue"} onClose={() => closePanel()} />
    </>
  );
}
