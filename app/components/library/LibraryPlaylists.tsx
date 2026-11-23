"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Disc3,
  Headphones,
  Play,
  Plus,
  Sparkles,
  Users,
} from "lucide-react";

import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";
import { usePlaylists } from "@/app/context/PlaylistProvider";
import CreatePlaylistModal from "@/app/playlists/CreatePlaylistModal";

export default function LibraryPlaylists() {
  const { playlists, createPlaylist } = usePlaylists();
  const { playSong } = usePlayer();

  const [selectedPlaylistId, setSelectedPlaylistId] = useState("");
  const [createOpen, setCreateOpen] = useState(false);

  const selectedPlaylist = useMemo(
    () =>
      playlists.find((playlist) => playlist.id === selectedPlaylistId) ??
      playlists[0],
    [playlists, selectedPlaylistId]
  );

  const selectedSongs = useMemo(
    () =>
      selectedPlaylist
        ? selectedPlaylist.songs
            .map((songId) => songs.find((song) => song.id === songId))
            .filter((song): song is (typeof songs)[number] => Boolean(song))
        : [],
    [selectedPlaylist]
  );

  const playFirstAvailableSong = () => {
    if (selectedSongs[0]) playSong(selectedSongs[0]);
  };

  return (
    <>
      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-violet-300/60">
              Your collection
            </p>
            <div className="mt-2 flex items-center gap-3">
              <h2 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                Playlists
              </h2>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/50">
                {playlists.length}
              </span>
            </div>
            <p className="mt-2 text-sm text-white/40">
              Your personal soundspaces, all in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-violet-300/25 bg-violet-500/15 px-5 text-sm font-semibold text-violet-100 transition hover:border-violet-300/50 hover:bg-violet-500/25"
          >
            <Plus size={17} />
            Create playlist
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="group flex min-h-[210px] flex-col items-center justify-center rounded-[24px] border border-dashed border-violet-300/25 bg-gradient-to-br from-violet-500/[0.12] to-fuchsia-500/[0.04] p-5 text-center transition hover:border-violet-300/50 hover:from-violet-500/20"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/15 text-violet-200 transition group-hover:scale-110">
              <Plus size={27} />
            </span>
            <span className="mt-4 text-sm font-bold text-white">
              Create a playlist
            </span>
            <span className="mt-1 text-xs text-white/40">
              Build your next collection
            </span>
          </button>

          {playlists.map((playlist) => (
            <button
              type="button"
              key={playlist.id}
              onClick={() => setSelectedPlaylistId(playlist.id)}
              className={`group overflow-hidden rounded-[24px] border text-left transition duration-300 ${
                selectedPlaylist?.id === playlist.id
                  ? "border-violet-300/50 bg-violet-500/[0.10]"
                  : "border-white/[0.08] bg-white/[0.025] hover:border-white/20"
              }`}
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={playlist.cover}
                  alt={playlist.title}
                  fill
                  unoptimized
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 45vw, 220px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
                <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] text-white/80 backdrop-blur-md">
                  {playlist.songs.length} tracks
                </span>
                <span className="absolute bottom-3 left-3 right-3 truncate text-base font-bold text-white">
                  {playlist.title}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-3">
                <span className="truncate text-xs text-white/45">
                  {playlist.creator}
                </span>
                <Disc3 size={16} className="shrink-0 text-violet-300/70" />
              </div>
            </button>
          ))}
        </div>

        {selectedPlaylist && (
          <div
            className="relative overflow-hidden rounded-[28px] border border-white/10"
            style={{
              boxShadow: `0 0 80px ${selectedPlaylist.theme.primary}16`,
            }}
          >
            <div className="absolute inset-0">
              <Image
                src={selectedPlaylist.cover}
                alt=""
                fill
                unoptimized
                className="object-cover opacity-35"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#08080d] via-[#08080d]/90 to-black/45" />
            </div>

            <div className="relative flex min-h-[270px] flex-col justify-end p-6 sm:p-9">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-violet-200/80">
                <Sparkles size={14} />
                Selected collection
                {selectedPlaylist.public && <span>· Public</span>}
              </div>

              <h3 className="mt-3 text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl">
                {selectedPlaylist.title}
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">
                {selectedPlaylist.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-white/50">
                <span className="inline-flex items-center gap-2">
                  <Users size={14} />
                  {selectedPlaylist.followers} followers
                </span>
                <span className="inline-flex items-center gap-2">
                  <Headphones size={14} />
                  {selectedSongs.length} available tracks
                </span>
              </div>

              <button
                type="button"
                onClick={playFirstAvailableSong}
                disabled={selectedSongs.length === 0}
                className="mt-6 inline-flex h-12 w-fit items-center gap-3 rounded-full bg-white px-6 text-sm font-bold text-black transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Play size={17} fill="currentColor" />
                Play collection
              </button>
            </div>
          </div>
        )}

        {selectedPlaylist && (
          <div className="rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-300/60">
                  Inside this collection
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {selectedPlaylist.title}
                </h3>
              </div>
              <span className="text-xs text-white/35">
                {selectedSongs.length} tracks
              </span>
            </div>

            {selectedSongs.length > 0 ? (
              <div className="space-y-1">
                {selectedSongs.map((song, index) => (
                  <button
                    type="button"
                    key={song.id}
                    onClick={() => playSong(song)}
                    className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-white/[0.05]"
                  >
                    <span className="w-5 text-xs text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={song.image}
                        alt={song.title}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="44px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white/85 group-hover:text-white">
                        {song.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-white/40">
                        {song.artist}
                      </p>
                    </div>
                    <Play
                      size={16}
                      className="text-white/30 transition group-hover:text-violet-200"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-white/[0.025] px-4 py-6 text-center text-sm text-white/40">
                This playlist is empty. Add songs to start listening.
              </p>
            )}
          </div>
        )}
      </section>

      <CreatePlaylistModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={createPlaylist}
      />
    </>
  );
}
