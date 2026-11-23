"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AudioLines,
  BadgeCheck,
  Heart,
  ListMusic,
  Mic2,
  MoreHorizontal,
  Pause,
  Play,
  Repeat2,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  Layers3,
  Info,
  X,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import type { Song } from "@/app/types/song";

type PanelTab = "lyrics" | "queue" | "album" | "about";

const waveform = [
  12, 19, 14, 26, 18, 34, 22, 42, 29, 48, 35, 24,
  39, 28, 46, 32, 20, 38, 25, 16, 31, 21, 13,
  28, 42, 24, 36, 18, 30, 14, 23, 12,
];

function formatTime(value: number) {
  const safe = Number.isFinite(value) ? Math.max(0, value) : 0;
  return `${Math.floor(safe / 60)}:${String(Math.floor(safe % 60)).padStart(2, "0")}`;
}

function PanelButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-w-0 items-center justify-center gap-2 rounded-full px-2 py-3 text-xs font-semibold transition sm:px-3 ${
        active
          ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-900/40"
          : "text-white/55 hover:bg-white/[0.06] hover:text-white"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export default function NowPlayingExact() {
  const {
    songs,
    currentSong,
    currentTime,
    isPlaying,
    togglePlay,
    previousSong,
    nextSong,
    isLiked,
    toggleLike,
    queue,
    playSong,
    playPlaylist,
    addToQueue,
    removeFromQueue,
    clearQueue,
  } = usePlayer();

  const [activeTab, setActiveTab] = useState<PanelTab>("lyrics");
  const [autoplay, setAutoplay] = useState(true);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const lyricRef = useRef<HTMLParagraphElement>(null);

  const activeSong = currentSong ?? songs[0];
  const lyrics = activeSong?.lyrics ?? [];
  const primary = activeSong?.theme?.primary ?? "#9333EA";
  const secondary = activeSong?.theme?.secondary ?? "#2563EB";

  const activeLyricIndex = useMemo(() => {
    let active = -1;
    lyrics.forEach((line, index) => {
      if (line.time <= currentTime) active = index;
    });
    return active;
  }, [lyrics, currentTime]);

  useEffect(() => {
    lyricRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [activeLyricIndex, activeTab]);

  const albumTracks = useMemo(
    () => songs.filter((song) => song.album === activeSong?.album),
    [songs, activeSong?.album]
  );

  const upcoming = queue.filter((song) => song.id !== activeSong?.id);

  if (!activeSong) {
    return (
      <div className="flex min-h-[600px] items-center justify-center rounded-3xl border border-white/10 bg-[#090713] text-white/50">
        Your MoonWave listening session will appear here.
      </div>
    );
  }

  const selectAlbumTrack = (song: Song) => {
    const index = albumTracks.findIndex((track) => track.id === song.id);
    if (index < 0) return;
    playPlaylist([
      ...albumTracks.slice(index),
      ...albumTracks.slice(0, index),
    ]);
  };

  return (
    <section
      key={activeSong.id}
      className="relative isolate min-h-[620px] overflow-hidden bg-[#05030e] text-white lg:h-[620px] lg:min-h-[620px]"
      style={{
        "--mw-primary": primary,
        "--mw-secondary": secondary,
      } as React.CSSProperties}
    >
      {/* Cover-driven cosmic atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-30">
        <Image
          src={activeSong.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover opacity-30 blur-3xl"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `radial-gradient(ellipse at 30% 42%, ${primary}55, transparent 48%), radial-gradient(ellipse at 85% 15%, ${secondary}45, transparent 42%)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#080414]/20 via-[#080414]/35 to-[#080414]/85" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#05030e] via-transparent to-[#05030e]/25" />

      <div className="relative z-10 grid min-h-[680px] gap-5 px-4 py-4 sm:px-6 lg:min-h-[680px] lg:grid-cols-[minmax(0,1.15fr)_minmax(390px,.9fr)] lg:gap-6 lg:px-7 lg:py-3">
        {/* LEFT: MOONWAVE SPATIAL CANVAS */}
        <div className="relative z-10 flex min-w-0 flex-col items-center justify-center overflow-hidden py-6 text-center">

          {/* Ambient spatial field */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="absolute h-[440px] w-[440px] rounded-full bg-violet-600/[0.08] blur-[90px]" />
            <div className="absolute h-[350px] w-[350px] rounded-full border border-violet-300/[0.08]" />
            <div className="absolute h-[430px] w-[430px] rounded-full border border-fuchsia-300/[0.07]" />
            <div className="absolute h-[510px] w-[510px] rounded-full border border-blue-300/[0.05]" />
          </div>

          {/* Listening status */}
          <div className="relative z-10 mb-8 flex items-center gap-2 rounded-full border border-violet-300/20 bg-black/25 px-4 py-2 backdrop-blur-xl">
            <span className={`h-2 w-2 rounded-full ${isPlaying ? "animate-pulse bg-emerald-400" : "bg-white/40"}`} />
            <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-violet-100/75">
              {isPlaying ? "Now experiencing" : "Listening space"}
            </span>
            <span className="h-1 w-1 rounded-full bg-violet-300/60" />
            <span className="text-[9px] font-semibold tracking-wider text-white/40">
              MOONWAVE SPATIAL
            </span>
          </div>

          {/* Floating album artwork */}
          <div className="relative z-10 flex h-[min(31vw,340px)] w-[min(31vw,340px)] min-h-[230px] min-w-[230px] max-h-[340px] max-w-[340px] items-center justify-center">

            <div
              className={`absolute inset-[-38px] rounded-full blur-3xl transition-opacity duration-1000 ${isPlaying ? "opacity-50" : "opacity-25"}`}
              style={{ backgroundColor: primary }}
            />

            <div
              className="absolute inset-[-30px] rounded-full border border-violet-300/40"
              style={{ boxShadow: `0 0 40px ${primary}44` }}
            />

            <div
              className="absolute inset-[-20px] rounded-full border border-fuchsia-300/30"
              style={{ transform: "rotateX(62deg) rotateZ(-18deg)" }}
            />

            <div
              className={`absolute inset-[-27px] rounded-full border border-blue-300/25 ${isPlaying ? "animate-[spin_32s_linear_infinite]" : ""}`}
            >
              <span className="absolute left-1/2 top-[-4px] h-2 w-2 rounded-full bg-fuchsia-300 shadow-[0_0_16px_#e879f9]" />
            </div>

            <div
              className={`absolute inset-[-12px] rounded-full border-2 transition-all duration-700 ${isPlaying ? "shadow-[0_0_35px_var(--mw-primary)]" : ""}`}
              style={{ borderColor: `${primary}99` }}
            />

            <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/40 shadow-[0_25px_100px_rgba(0,0,0,.65)]">
              <Image
                src={activeSong.image}
                alt={activeSong.title}
                fill
                priority
                sizes="340px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(145deg, ${primary}22, transparent 55%, ${secondary}44)`,
                }}
              />
              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
            </div>
          </div>

          {/* Track identity */}
          <div className="relative z-10 mt-9">
            <div className="flex items-center justify-center gap-2 text-[9px] font-bold uppercase tracking-[0.38em] text-violet-200/60">
              <span className="h-px w-8 bg-violet-300/40" />
              THE SOUND UNIVERSE
              <span className="h-px w-8 bg-violet-300/40" />
            </div>

            <div className="mt-3 flex max-w-full items-center justify-center gap-3">
              <h1 className="max-w-[min(65vw,520px)] truncate text-3xl font-black tracking-[-0.055em] text-white sm:text-4xl lg:text-5xl">
                {activeSong.title}
              </h1>
              <button
                type="button"
                onClick={() => toggleLike(activeSong)}
                aria-label={isLiked ? "Unlike song" : "Like song"}
                className="shrink-0 transition duration-300 hover:scale-125"
                style={{ color: isLiked ? primary : "rgba(255,255,255,.8)" }}
              >
                <Heart size={23} fill={isLiked ? "currentColor" : "none"} />
              </button>
            </div>

            <p className="mt-2 flex items-center justify-center gap-2 text-sm text-white/65">
              {activeSong.artist}
              <BadgeCheck size={15} className="fill-blue-500 text-blue-500" />
            </p>
          </div>

          {/* Album and audio identity */}
          <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[10px] font-medium text-white/70 backdrop-blur-xl">
              {activeSong.album}
            </span>
            <span className="rounded-full border border-violet-300/20 bg-violet-500/[0.08] px-4 py-2 text-[10px] font-semibold tracking-wider text-violet-200">
              <AudioLines size={12} className="mr-1.5 inline" />
              LOSSLESS AUDIO
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[10px] text-white/55">
              {activeSong.year ?? "MoonWave"}
            </span>
          </div>

          {/* Spatial sound signature */}
          <div className="relative z-10 mt-8 flex items-center gap-3">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-violet-300/50" />
            <span className="text-[9px] font-bold uppercase tracking-[0.32em] text-white/35">
              {activeSong.genre || "SPATIAL SOUND EXPERIENCE"}
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-violet-300/50" />
          </div>

          <p className="relative z-10 mt-4 max-w-sm text-xs leading-6 text-white/35">
            Every frequency. Every emotion. Experience the music beyond sound.
          </p>
        </div>

        {/* RIGHT: Lyrics, queue, album and about */}
        <aside className="relative z-10 flex min-w-0 flex-col gap-3 py-1 lg:min-h-0">
          <section className="flex h-[440px] min-h-[420px] flex-none flex-col overflow-hidden rounded-[27px] border border-violet-300/20 bg-[#090716]/85 shadow-[0_0_40px_rgba(139,92,246,.12)] backdrop-blur-2xl lg:min-h-0">
            <div className="grid grid-cols-4 gap-1 border-b border-white/10 p-3">
              <PanelButton active={activeTab === "lyrics"} onClick={() => setActiveTab("lyrics")} icon={<Mic2 size={16} />} label="Lyrics" />
              <PanelButton active={activeTab === "queue"} onClick={() => setActiveTab("queue")} icon={<ListMusic size={16} />} label="Queue" />
              <PanelButton active={activeTab === "album"} onClick={() => setActiveTab("album")} icon={<Layers3 size={16} />} label="Album" />
              <PanelButton active={activeTab === "about"} onClick={() => setActiveTab("about")} icon={<Info size={16} />} label="About" />
            </div>

            {activeTab === "lyrics" && (
              <>
                <div className="flex min-h-0 flex-1 flex-col justify-start gap-1 overflow-y-auto px-4 py-3 sm:px-6">
                  {lyrics.length ? (
                    lyrics.map((line, index) => {
                      const active = index === activeLyricIndex;
                      return (
                        <p
                          key={`${activeSong.id}-${line.time}-${index}`}
                          ref={active ? lyricRef : null}
                          className={`rounded-full px-3 py-2.5 text-center text-sm leading-relaxed transition sm:text-base ${
                            active ? "font-bold text-white" : "text-violet-100/65"
                          }`}
                          style={
                            active
                              ? {
                                  border: `1px solid ${primary}99`,
                                  background: `linear-gradient(90deg, ${primary}55, ${secondary}44, ${primary}55)`,
                                  boxShadow: `0 0 22px ${primary}33`,
                                }
                              : undefined
                          }
                        >
                          {line.text}
                        </p>
                      );
                    })
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                      <Mic2 size={30} className="text-violet-300/70" />
                      <p className="mt-3 text-sm text-white/65">Lyrics are not available for this track yet.</p>
                    </div>
                  )}
                </div>

              </>
            )}

            {activeTab === "queue" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <div>
                    <p className="text-sm font-semibold">Up Next ({upcoming.length})</p>
                    <p className="mt-1 text-[11px] text-white/40">Your listening queue</p>
                  </div>
                  <button
                    type="button"
                    onClick={clearQueue}
                    disabled={!queue.length}
                    className="text-xs text-white/50 hover:text-white disabled:opacity-30"
                  >
                    Clear queue
                  </button>
                </div>
                <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
                  {upcoming.length ? upcoming.map((song, index) => (
                    <QueueRow
                      key={`${song.id}-${index}`}
                      song={song}
                      onPlay={() => playSong(song)}
                      onRemove={() => removeFromQueue(song.id)}
                    />
                  )) : (
                    <p className="py-12 text-center text-sm text-white/45">Your queue is empty.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === "album" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex items-center gap-3 border-b border-white/10 p-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image src={activeSong.image} alt={activeSong.album} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base font-bold">{activeSong.album}</p>
                    <p className="mt-1 text-xs text-white/55">{activeSong.artist}</p>
                    <p className="mt-1 text-[10px] text-violet-300">{activeSong.year} · {albumTracks.length} TRACKS</p>
                  </div>
                </div>
                <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-3">
                  {albumTracks.map((song, index) => (
                    <button
                      type="button"
                      key={song.id}
                      onClick={() => selectAlbumTrack(song)}
                      className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-white/[0.06] ${
                        song.id === activeSong.id ? "bg-violet-500/15" : ""
                      }`}
                    >
                      <span className="w-5 text-center text-xs text-white/35">{index + 1}</span>
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                        <Image src={song.image} alt={song.title} fill sizes="40px" className="object-cover" />
                      </div>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{song.title}</span>
                        <span className="mt-1 block truncate text-xs text-white/45">{song.artist}</span>
                      </span>
                      <Play size={14} className="text-white/45" />
                    </button>
                  ))}
                  {!albumTracks.length && <p className="py-10 text-center text-sm text-white/45">No tracks found for this album.</p>}
                </div>
              </div>
            )}

            {activeTab === "about" && (
              <div className="flex flex-1 flex-col items-center justify-center p-7 text-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                  <Image src={activeSong.image} alt={activeSong.title} fill sizes="128px" className="object-cover" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{activeSong.title}</h3>
                <p className="mt-1 text-sm text-white/55">{activeSong.artist}</p>
                <div className="mt-5 grid w-full max-w-sm grid-cols-2 gap-2 text-left">
                  <InfoTile label="Album" value={activeSong.album} />
                  <InfoTile label="Release year" value={String(activeSong.year ?? "—")} />
                  <InfoTile label="Genre" value={activeSong.genre ?? "—"} />
                  <InfoTile label="Duration" value={activeSong.durationLabel ?? "—"} />
                </div>
              </div>
            )}
          </section>

          {/* UP NEXT preview */}
          <section className="min-h-[145px] overflow-hidden rounded-[25px] border border-violet-300/20 bg-[#090716]/85 px-4 py-3 shadow-[0_0_30px_rgba(139,92,246,.1)] backdrop-blur-2xl">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold">Up Next <span className="text-white/45">({upcoming.length})</span></h2>
              </div>
              <button
                type="button"
                onClick={() => setAutoplay((value) => !value)}
                className="flex items-center gap-2 text-[11px] text-white/65"
              >
                Autoplay
                <span className={`relative h-5 w-10 rounded-full transition ${autoplay ? "bg-violet-600" : "bg-white/20"}`}>
                  <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition ${autoplay ? "left-[22px]" : "left-0.5"}`} />
                </span>
              </button>
            </div>
            {upcoming.slice(0, 3).map((song, index) => (
              <QueueRow
                key={`${song.id}-preview-${index}`}
                song={song}
                onPlay={() => playSong(song)}
                onRemove={() => removeFromQueue(song.id)}
                compact
              />
            ))}
            {!upcoming.length && (
              <p className="py-4 text-center text-xs text-white/40">Add tracks to your queue to see what plays next.</p>
            )}
            <button
              type="button"
              onClick={() => setActiveTab("queue")}
              className="mt-2 w-full border-t border-white/[0.07] pt-2 text-center text-[11px] font-semibold text-violet-300 hover:text-white"
            >
              View full queue
            </button>
          </section>
        </aside>
      </div>
    </section>
  );
}

function QueueRow({
  song,
  onPlay,
  onRemove,
  compact = false,
}: {
  song: Song;
  onPlay: () => void;
  onRemove: () => void;
  compact?: boolean;
}) {
  return (
    <div className="group flex min-w-0 items-center gap-3 border-b border-white/[0.06] py-2 last:border-0">
      <button
        type="button"
        onClick={onPlay}
        className={`relative shrink-0 overflow-hidden rounded-lg ${compact ? "h-11 w-14" : "h-12 w-12"}`}
        aria-label={`Play ${song.title}`}
      >
        <Image src={song.image} alt={song.title} fill sizes="56px" className="object-cover" />
        <span className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition group-hover:opacity-100">
          <Play size={15} fill="white" />
        </span>
      </button>
      <button type="button" onClick={onPlay} className="min-w-0 flex-1 text-left">
        <span className="block truncate text-xs font-semibold text-white">{song.title}</span>
        <span className="mt-1 block truncate text-[10px] text-white/50">{song.artist}</span>
      </button>
      <span className="shrink-0 text-[10px] text-white/45">{song.durationLabel}</span>
      <button type="button" onClick={onRemove} aria-label={`Remove ${song.title}`} className="shrink-0 p-1 text-white/30 transition hover:text-white">
        <X size={14} />
      </button>
    </div>
  );
}

function InfoTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.035] p-3">
      <p className="text-[9px] font-bold uppercase tracking-wider text-white/35">{label}</p>
      <p className="mt-1 truncate text-xs font-semibold text-white/85">{value}</p>
    </div>
  );
}
