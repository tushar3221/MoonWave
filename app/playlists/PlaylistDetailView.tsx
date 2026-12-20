"use client";

import { useState } from "react";

import {
  Heart,
  ListPlus,
  Play,
  Pause,
  Shuffle,
  Sparkles,
} from "lucide-react";

import Image from "next/image";

import MoonwaveShell from "@/app/components/layout/MoonwaveShell";

import { usePlayer } from "@/app/context/AudioProvider";
import { usePlaylists } from "@/app/context/PlaylistProvider";
import { useCatalogue } from "@/app/context/CatalogueProvider";

import { songs as fallbackSongs } from "@/app/data/songs";

import AddSongsModal from "./AddSongsModal";

function shuffleTracks<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

interface Props {
  id: string;
}

export default function PlaylistDetailView({ id }: Props) {

  const [open, setOpen] = useState(false);
  const [favorite, setFavorite] = useState(false);

  const {
    currentSong,
    isPlaying,
    queue,
    becaliveExperience,
    playPlaylist,
    togglePlay,
  } = usePlayer();

  const {
    playlists,
    addSongToPlaylist,
  } = usePlaylists();

  const { songs: catalogueSongs } = useCatalogue();
  const songs = catalogueSongs.length > 0 ? catalogueSongs : fallbackSongs;

  const playlist = playlists.find(
    (item) => item.id === id
  );

  const playlistSongs = playlist
    ? playlist.songs
        .map((songId) =>
          songs.find((song) => song.id === songId)
        )
        .filter(
          (song): song is (typeof songs)[number] =>
            Boolean(song)
        )
    : [];

  if (!playlist) {
    return (
      <MoonwaveShell activePage="Playlists" contentClassName="flex min-h-[50vh] items-center justify-center px-6 pb-6">
        <div className="text-center">
          <Sparkles
            size={42}
            className="mx-auto mb-5 text-violet-400"
          />

          <h1 className="text-3xl font-black">
            Playlist not found
          </h1>

          <p className="mt-2 text-white/40">
            This collection is no longer available.
          </p>
        </div>
      </MoonwaveShell>
    );
  }

  const playlistActive =
    playlistSongs.length > 0 &&
    queue.length === playlistSongs.length &&
    queue.every((song, i) => song.id === playlistSongs[i].id) &&
    playlistSongs.some(song => song.id === currentSong?.id) &&
    becaliveExperience.id === "master";

  const handlePlay = () => {
    if (!playlistSongs.length) return;

    if (playlistActive) {
      togglePlay();
      return;
    }

    playPlaylist(playlistSongs);
  };

  const handleShuffle = () => {
    if (!playlistSongs.length) return;
    playPlaylist(shuffleTracks(playlistSongs));
  };

  return (
    <>
      <MoonwaveShell
        activePage="Playlists"
        contentClassName="space-y-10 px-4 pb-[440px] pt-5 sm:px-6 lg:px-8 lg:pt-8"
      >

                {/* Playlist hero */}
                <section className="relative overflow-hidden rounded-[34px] border-white/[0.08] bg-white/[0.025] shadow-[0_35px_100px_rgba(0,0,0,0.42)] backdrop-blur-xl">

                  {/* Atmospheric layers */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(139,92,246,0.22),transparent_34%),radial-gradient(circle_at_85%_85%,rgba(6,182,212,0.13),transparent_36%)]" />

                  <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

                  <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-500/8 blur-3xl" />

                  <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[300px_1fr] lg:gap-10 lg:p-10">

                    {/* Artwork */}
                    <div className="relative aspect-square overflow-hidden rounded-[28px] bg-black/30 shadow-[0_25px_70px_rgba(0,0,0,0.5)]">
                      <Image
                        src={playlist.cover}
                        alt={`${playlist.title} playlist cover`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 300px, 80vw"
                        className="object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/5" />

                      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/45 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white/75 backdrop-blur-xl">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.9)]" />
                        Playlist
                      </div>
                    </div>

                    {/* Identity */}
                    <div className="flex min-w-0 flex-col justify-center">

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-violet-300/80">
                          MoonWave collection
                        </span>

                        <span className="h-1 w-1 rounded-full bg-white/20" />

                        <span className="text-xs text-white/35">
                          {playlist.songs.length} tracks
                        </span>
                      </div>

                      <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl lg:text-7xl">
                        {playlist.title}
                      </h1>

                      <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">
                        {playlist.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                        <span className="font-semibold text-white/75">
                          {playlist.creator}
                        </span>

                        <span className="text-white/20">
                          •
                        </span>

                        <span className="text-white/40">
                          {playlist.followers} followers
                        </span>

                        <span className="text-white/20">
                          •
                        </span>

                        <span className="text-white/40">
                          {playlistSongs.length} available tracks
                        </span>
                      </div>

                      {/* Controls */}
                      <div className="mt-8 flex flex-wrap items-center gap-3">

                        <button
                          type="button"
                          onClick={handlePlay}
                          disabled={!playlistSongs.length}
                          className="group inline-flex items-center gap-3 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_35px_rgba(139,92,246,0.3)] transition hover:-translate-y-0.5 hover:bg-violet-400 hover:shadow-[0_0_45px_rgba(139,92,246,0.45)] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                            {playlistActive && isPlaying ? (
                              <Pause size={15} fill="currentColor" />
                            ) : (
                              <Play size={15} fill="currentColor" />
                            )}
                          </span>

                          {playlistActive && isPlaying
                            ? "Pause"
                            : "Play"}
                        </button>

                        <button
                          type="button"
                          onClick={handleShuffle}
                          disabled={!playlistSongs.length}
                          className="inline-flex items-center gap-2 rounded-full bg-white/[0.035] px-5 py-3.5 text-sm font-semibold text-white/75 backdrop-blur-xl transition hover:border-violet-400/25 hover:bg-violet-500/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Shuffle size={17} />
                          Shuffle
                        </button>

                        <button
                          type="button"
                          onClick={() => setOpen(true)}
                          className="inline-flex items-center gap-2 rounded-full bg-white/[0.035] px-5 py-3.5 text-sm font-semibold text-white/75 backdrop-blur-xl transition hover:border-cyan-400/25 hover:bg-cyan-500/10 hover:text-white"
                        >
                          <ListPlus size={17} />
                          Add Songs
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setFavorite((value) => !value)
                          }
                          className={`flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-xl transition ${
                            favorite
                              ? "border-violet-400/30 bg-violet-500/15 text-violet-300"
                              : "border-white/10 bg-white/[0.035] text-white/60 hover:border-violet-400/25 hover:text-white"
                          }`}
                          aria-label={
                            favorite
                              ? "Remove from favorites"
                              : "Add to favorites"
                          }
                        >
                          <Heart
                            size={18}
                            fill={
                              favorite
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>
                      </div>

                      {/* Collection signal */}
                      <div className="mt-8 flex flex-wrap gap-2">
                        <span className="rounded-full border-violet-400/15 bg-violet-500/8 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-300/70">
                          Curated
                        </span>

                        <span className="rounded-full border-cyan-400/15 bg-cyan-500/8 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300/70">
                          MoonWave Audio
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Tracklist */}
                <section className="scroll-mt-28">
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-violet-300/65">
                        Listening queue
                      </p>

                      <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                        Tracks
                      </h2>
                    </div>

                    <span className="hidden text-xs text-white/30 sm:block">
                      {playlistSongs.length} songs
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-[28px] border-white/[0.08] bg-white/[0.025] backdrop-blur-xl">

                    {/* Table heading */}
                    <div className="hidden grid-cols-[50px_minmax(280px,1.7fr)_minmax(180px,1fr)_90px] gap-4 border-white/[0.07] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/25 md:grid">
                      <span>#</span>
                      <span>Track</span>
                      <span>Album</span>
                      <span className="text-right">
                        Time
                      </span>
                    </div>

                    {playlistSongs.length === 0 ? (
                      <div className="px-6 py-16 text-center">
                        <ListPlus
                          size={34}
                          className="mx-auto text-violet-400/60"
                        />

                        <h3 className="mt-4 text-lg font-bold text-white">
                          This playlist is empty
                        </h3>

                        <p className="mt-2 text-sm text-white/35">
                          Add some music to start listening.
                        </p>
                      </div>
                    ) : (
                      <div>
                        {playlistSongs.map(
                          (song, index) => {
                            const active =
                              currentSong?.id ===
                              song.id;

                            return (
                              <button
                                key={song.id}
                                type="button"
                                onClick={() => {
                                  if (playlistActive && active) {
                                    togglePlay();
                                  } else {
                                    playPlaylist([
                                      ...playlistSongs.slice(index),
                                      ...playlistSongs.slice(0, index),
                                    ]);
                                  }
                                }}
                                className={`group relative grid w-full items-center gap-4 border-b border-white/[0.055] px-4 py-4 text-left transition last:border-b-0 md:grid-cols-[50px_minmax(280px,1.7fr)_minmax(180px,1fr)_90px] md:px-5 ${
                                  active
                                    ? "bg-violet-500/[0.09]"
                                    : "hover:bg-white/[0.035]"
                                }`}
                              >
                                <span
                                  className={`hidden text-sm md:block ${
                                    active
                                      ? "text-violet-300"
                                      : "text-white/25"
                                  }`}
                                >
                                  {active &&
                                  isPlaying
                                    ? (
                                      <span className="inline-flex items-end gap-0.5">
                                        <span className="h-3 w-0.5 animate-pulse rounded-full bg-violet-400" />
                                        <span className="h-4 w-0.5 animate-pulse rounded-full bg-violet-300 [animation-delay:120ms]" />
                                        <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-cyan-300 [animation-delay:240ms]" />
                                      </span>
                                    )
                                    : index + 1}
                                </span>

                                <span className="flex min-w-0 items-center gap-4">
                                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-black/30">
                                    <Image
                                      src={song.image}
                                      alt={song.title}
                                      fill
                                      sizes="56px"
                                      className="object-cover"
                                    />

                                    <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-100 transition">
                                      {playlistActive && active && isPlaying ? (
                                        <Pause size={17} fill="currentColor" />
                                      ) : (
                                        <Play size={17} fill="currentColor" />
                                      )}
                                    </span>
                                  </span>

                                  <span className="min-w-0">
                                    <span
                                      className={`block truncate text-sm font-bold sm:text-base ${
                                        active
                                          ? "text-violet-200"
                                          : "text-white"
                                      }`}
                                    >
                                      {song.title}
                                    </span>

                                    <span className="mt-1 block truncate text-xs text-white/40 sm:text-sm">
                                      {song.artist}
                                    </span>
                                  </span>
                                </span>

                                <span className="hidden truncate text-sm text-white/40 md:block">
                                  {song.album}
                                </span>

                                <span className="text-right text-xs text-white/35">
                                  {song.durationLabel}
                                </span>
                              </button>
                            );
                          }
                        )}
                      </div>
                    )}
                  </div>
                </section>
      </MoonwaveShell>

      <AddSongsModal
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(song) => {
          addSongToPlaylist(
            playlist.id,
            song
          );
        }}
      />
    </>
  );
}
