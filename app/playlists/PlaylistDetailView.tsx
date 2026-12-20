"use client";

import { useEffect, useState } from "react";

import {
  ListPlus,
  Play,
  Pause,
  Shuffle,
  Sparkles,
} from "lucide-react";

import Image from "next/image";

import MoonwaveShell from "@/app/components/layout/MoonwaveShell";

import { usePlayer } from "@/app/context/AudioProvider";
import { usePlaylists, isOfficialPlaylist } from "@/app/context/PlaylistProvider";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import Link from "next/link";
import { useCatalogue } from "@/app/context/CatalogueProvider";

import { songs as fallbackSongs } from "@/app/data/songs";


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

  const [editing, setEditing] = useState(false);
  const [showAddMusic, setShowAddMusic] = useState(false);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const { navigate } = useMoonWaveNavigation();

  useEffect(() => {
    if (showAddMusic) {
      document.getElementById("moonwave-add-music")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [showAddMusic, id]);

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
    hydrated,
    pending,
    error,
    refreshPlaylists,
    addSongToPlaylist,
    removeSongFromPlaylist,
    updatePlaylist,
    deletePlaylist,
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
            {!hydrated ? (error ? "Unable to load playlist" : "Loading playlist...") : "Playlist not found"}
          </h1>

          <p className="mt-2 text-white/40">
            {error || (hydrated ? "This collection is no longer available." : "Please wait.")}
          </p>
          {!hydrated && error && <button type="button" onClick={() => void refreshPlaylists()} className="mt-4 rounded-full border border-white/20 px-4 py-2">Retry</button>}
          <p className="mt-4">
            <Link href="/playlists" className="text-violet-300 underline">Back to Playlists</Link>
          </p>
        </div>
      </MoonwaveShell>
    );
  }

  const editable = !isOfficialPlaylist(playlist.id) && hydrated;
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
        contentClassName="space-y-5 px-4 pb-[440px] pt-5 sm:px-6 lg:px-8 lg:pt-8"
      >

                {/* Playlist hero */}
                <section className="relative overflow-hidden rounded-[34px] border-white/[0.08] bg-white/[0.025] shadow-[0_35px_100px_rgba(0,0,0,0.42)] backdrop-blur-xl">

                  {/* Atmospheric layers */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(139,92,246,0.22),transparent_34%),radial-gradient(circle_at_85%_85%,rgba(6,182,212,0.13),transparent_36%)]" />

                  <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

                  <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-500/8 blur-3xl" />

                  <div className="relative grid items-center gap-4 p-4 sm:grid-cols-[144px_minmax(0,1fr)] sm:gap-6 sm:p-5 lg:grid-cols-[190px_minmax(0,1fr)] lg:p-6">

                    {/* Artwork */}
                    <div className="relative aspect-square w-full max-w-[124px] overflow-hidden rounded-2xl bg-black/30 shadow-[0_18px_40px_rgba(0,0,0,0.5)] sm:max-w-none">
                      <Image
                        src={playlist.cover}
                        alt={`${playlist.title} playlist cover`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 190px, (min-width: 640px) 144px, 124px"
                        className="object-cover"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/5" />

                    </div>

                    {/* Identity */}
                    <div className="flex min-w-0 flex-col justify-center">

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-violet-300/80">
                          {isOfficialPlaylist(playlist.id) ? "Official collection" : "Personal playlist"}
                        </span>

                        <span className="h-1 w-1 rounded-full bg-white/20" />

                        <span className="text-xs text-white/35">
                          {playlist.songs.length} tracks
                        </span>
                      </div>

                      <h1 className="mt-2 max-w-4xl break-words text-2xl font-black tracking-[-0.035em] text-white sm:text-3xl lg:text-4xl">
                        {playlist.title}
                      </h1>

                      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/65 sm:text-sm">
                        {playlist.description}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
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
                      <div className="mt-4 flex flex-wrap items-center gap-2">

                        <button
                          type="button"
                          onClick={handlePlay}
                          disabled={!playlistSongs.length}
                          className="group inline-flex min-h-9 items-center gap-2 rounded-full bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-[0_0_24px_rgba(139,92,246,0.25)] transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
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
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.035] px-3 py-2 text-xs font-semibold text-white/85 transition hover:bg-violet-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Shuffle size={17} />
                          Shuffle
                        </button>

                        {editable && (
                          <>
                            <button
                              type="button"
                              disabled={pending}
                              aria-expanded={showAddMusic}
                              aria-controls={showAddMusic ? "moonwave-add-music" : undefined}
                              onClick={() => setShowAddMusic((open) => !open)}
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/10 px-3 py-2 text-xs font-semibold text-[#f2d29a] disabled:opacity-40"
                            >
                              <ListPlus size={15} /> {showAddMusic ? "Close Add Music" : "Add Music"}
                            </button>
                            <button type="button" disabled={pending} aria-expanded={editing} onClick={() => { setName(playlist.title); setEditing((open) => !open); }} className="min-h-9 rounded-full border border-white/15 px-3 py-2 text-xs font-semibold text-white disabled:opacity-40">Rename</button>
                            <button
                              type="button"
                              disabled={pending}
                              onClick={async () => {
                                if (window.confirm(`Delete "${playlist.title}"? This removes the playlist, not the songs.`)) {
                                  if (await deletePlaylist(playlist.id)) navigate("/playlists");
                                }
                              }}
                              className="min-h-9 rounded-full border border-rose-300/30 px-3 py-2 text-xs font-semibold text-rose-200 disabled:opacity-40"
                            >
                              Delete Playlist
                            </button>
                          </>
                        )}
                      </div>

                      {editable && editing && (
                        <form
                          onSubmit={async (event) => {
                            event.preventDefault();
                            if (name.trim() && await updatePlaylist(playlist.id, { title: name.trim() })) {
                              setEditing(false);
                              setNotice("Playlist renamed.");
                            }
                          }}
                          className="mt-4 flex flex-wrap items-center gap-2"
                        >
                          <input aria-label="New playlist name" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#100b20] px-3 py-2 text-white" />
                          <button type="submit" disabled={pending || !name.trim()} className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">Save Name</button>
                          <button type="button" onClick={() => setEditing(false)} className="text-sm text-white/75">Cancel</button>
                        </form>
                      )}
                      {error && (!showAddMusic || editing) && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
                      {notice && !showAddMusic && <p role="status" className="mt-3 text-sm text-emerald-200">{notice}</p>}

                    </div>
                  </div>
                </section>

                {editable && showAddMusic && (
                  <section id="moonwave-add-music" className="scroll-mt-28 space-y-2 rounded-2xl border border-[#d5b57a]/25 bg-[#100b20]/90 px-3 py-2.5 sm:px-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-sm font-bold text-white">Add Music</h2>
                      <button type="button" onClick={() => setShowAddMusic(false)} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/75">Done</button>
                    </div>
                    {songs.length === 0 && <p className="text-sm text-white/65">Music is not available yet.</p>}
                    {songs.map((song) => {
                      const included = playlist.songs.includes(song.id);
                      return (
                        <div key={song.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-2">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                              <Image src={song.image || "/covers/becalive-official.png"} alt="" fill sizes="40px" unoptimized className="object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-white">{song.title}</p>
                              <p className="truncate text-xs text-violet-200/70">{song.id === "becalive" ? "Original Master" : song.artist}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={pending}
                            onClick={async () => {
                              setNotice("");
                              const saved = included ? await removeSongFromPlaylist(playlist.id, song.id) : await addSongToPlaylist(playlist.id, song);
                              if (saved) setNotice(included ? "Removed from playlist." : "Added to playlist.");
                            }}
                            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold disabled:opacity-40 ${included ? "border-rose-300/30 text-rose-200" : "border-[#d5b57a]/40 bg-[#d5b57a]/10 text-[#f2d29a]"}`}
                          >
                            {included ? "− Remove" : "+ Add"}
                          </button>
                        </div>
                      );
                    })}
                    {error && !editing && <p role="alert" className="text-xs text-rose-300">{error}</p>}
                    {notice && <p role="status" className="text-xs text-emerald-200">{notice}</p>}
                  </section>
                )}

                {/* Tracklist */}
                <section className="scroll-mt-28">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">Tracks</h2>

                    <span className="hidden text-xs text-white/30 sm:block">
                      {playlistSongs.length} songs
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-[28px] border-white/[0.08] bg-white/[0.025] backdrop-blur-xl">

                    {/* Table heading */}
                    <div className={`hidden gap-3 border-white/[0.07] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55 lg:grid ${editable ? "grid-cols-[36px_minmax(0,1.7fr)_minmax(0,1fr)_62px_88px]" : "grid-cols-[36px_minmax(0,1.7fr)_minmax(0,1fr)_62px]"}`}>
                      <span>#</span>
                      <span>Track</span>
                      <span>Album</span>
                      <span className="text-right">
                        Time
                      </span>
                      {editable && <span className="text-right">Manage</span>}
                    </div>

                    {playlistSongs.length === 0 ? (
                      <div className="px-4 py-6 text-center">
                        <ListPlus
                          size={34}
                          className="mx-auto text-violet-400/60"
                        />

                        <h3 className="mt-4 text-lg font-bold text-white">
                          This playlist is empty
                        </h3>

                        <p className="mt-1 text-xs text-white/65">
                          Add some music to start listening.
                        </p>
                        {editable && !showAddMusic && (
                          <button
                            type="button"
                            disabled={pending}
                            onClick={() => setShowAddMusic(true)}
                            className="mt-3 rounded-full border border-[#d5b57a]/40 bg-[#d5b57a]/10 px-4 py-2 text-xs font-semibold text-[#f2d29a] disabled:opacity-40"
                          >
                            + Add Music
                          </button>
                        )}
                      </div>
                    ) : (
                      <div>
                        {playlistSongs.map(
                          (song, index) => {
                            const active =
                              currentSong?.id === song.id &&
                              becaliveExperience.id === "master";

                            return (
                              <div key={song.id} className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] px-4 py-2 last:border-b-0 lg:flex-nowrap lg:px-5">
                              <button
                                type="button"
                                aria-label={`${playlistActive && active && isPlaying ? "Pause" : "Play"} ${song.title}`}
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
                                className={`group relative grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl py-2 text-left transition lg:grid-cols-[36px_minmax(0,1.7fr)_minmax(0,1fr)_62px] ${
                                  active
                                    ? "bg-violet-500/[0.09]"
                                    : "hover:bg-white/[0.035]"
                                }`}
                              >
                                <span
                                  className={`hidden text-sm lg:block ${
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

                                <span className="hidden truncate text-sm text-white/40 lg:block">
                                  {song.album}
                                </span>

                                <span className="text-right text-xs text-white/35">
                                  {song.durationLabel}
                                </span>
                              </button>
                              {editable && (
                                <button
                                  type="button"
                                  disabled={pending}
                                  aria-label={`Remove ${song.title} from playlist`}
                                  onClick={() => void removeSongFromPlaylist(playlist.id, song.id)}
                                  className="shrink-0 rounded-full border border-rose-300/25 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-400/10 disabled:opacity-40 lg:w-[88px]"
                                >
                                  Remove
                                </button>
                              )}
                              </div>
                            );
                          }
                        )}
                      </div>
                    )}
                  </div>
                </section>
      </MoonwaveShell>

    </>
  );
}
