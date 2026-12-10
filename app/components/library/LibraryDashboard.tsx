"use client";

import Image from "next/image";

import { useMemo, useState } from "react";
import {
  ChevronRight,
  Heart,
  MoreHorizontal,
  Play,
  Plus,
} from "lucide-react";

import type { Song } from "@/app/types/song";
import { useCatalogue } from "@/app/context/CatalogueProvider";
import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import { useLibrary } from "@/app/context/LibraryProvider";
import { usePlaylists } from "@/app/context/PlaylistProvider";
import CreatePlaylistModal from "@/app/playlists/CreatePlaylistModal";

export default function LibraryDashboard({
  onSelectSong,
}: {
  onSelectSong: (song: Song) => void;
}) {
  const { navigate } = useMoonWaveNavigation();
  const { songs, albums } = useCatalogue();
  const { playlists, createPlaylist } = usePlaylists();
  const { library: likedSongs, toggleFavorite } = useLibrary();
  const [createOpen, setCreateOpen] = useState(false);
  const [recentFilter, setRecentFilter] = useState("All");

  const liked = useMemo(
    () => songs.filter((song) => likedSongs.includes(song.id)),
    [songs, likedSongs]
  );

  const recentSongs = useMemo(() => {
    if (recentFilter === "Albums") {
      return songs.filter((song) =>
        albums.some((album) => album.songs.includes(song.id))
      );
    }
    if (recentFilter === "Playlists") {
      const ids = new Set(playlists.flatMap((playlist) => playlist.songs));
      return songs.filter((song) => ids.has(song.id));
    }
    if (recentFilter === "Songs") return songs;
    return songs;
  }, [recentFilter, playlists, songs, albums]);

  return (
    <>
      <div className="space-y-6">
        {/* PLAYLIST COLLECTION */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <button className="group flex items-center gap-2 text-left">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Your Playlists
              </h2>
              <ChevronRight size={20} className="text-white/40 transition group-hover:translate-x-1 group-hover:text-violet-300" />
            </button>
            <span className="text-xs font-semibold text-violet-300">
              {playlists.length} collections
            </span>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="group flex h-[138px] w-[145px] shrink-0 flex-col items-center justify-center rounded-[20px] border-dashed border-violet-400/40 bg-violet-500/[0.07] transition hover:border-violet-300/70 hover:bg-violet-500/[0.14]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/25 text-white/80 transition group-hover:scale-110 group-hover:text-violet-200">
                <Plus size={25} />
              </span>
              <span className="mt-3 text-xs font-bold text-white">
                Create Playlist
              </span>
            </button>

            {playlists.map((playlist) => (
              <button
                type="button"
                key={playlist.id}
                onClick={() => navigate(`/playlists/${playlist.id}`)}
                className="group w-[145px] shrink-0 overflow-hidden rounded-[20px] border-white/[0.08] bg-[#101019] text-left transition hover:-translate-y-1 hover:border-violet-300/40"
              >
                <div className="relative h-[92px] overflow-hidden">
                  <Image
                    src={playlist.cover}
                    alt={playlist.title}
                    fill
                    unoptimized
                    sizes="145px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    onError={(event) => { event.currentTarget.src = "/playlists/daily-mix.jpg"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                  <span className="absolute bottom-2 left-3 right-3 truncate text-xs font-bold text-white">
                    {playlist.title}
                  </span>
                </div>
                <div className="px-3 py-2 text-[11px] text-white/45">
                  {playlist.songs.length} tracks
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* RECENTLY ADDED */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Recently Added
              </h2>
              <ChevronRight size={19} className="text-white/40" />
            </div>
            <div className="flex items-center gap-1 rounded-full border-white/[0.07] bg-white/[0.025] p-1">
              {["All", "Songs", "Albums", "Playlists"].map((filter) => (
                <button
                  type="button"
                  key={filter}
                  onClick={() => setRecentFilter(filter)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                    recentFilter === filter
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                      : "text-white/45 hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 2xl:grid-cols-4">
            {recentSongs.slice(0, 6).map((song) => (
              <div
                key={song.id}
                className="group flex min-w-0 items-center gap-3 rounded-[17px] border-white/[0.06] bg-white/[0.025] p-2 transition hover:border-violet-300/20 hover:bg-white/[0.05]"
              >
                <button
                  type="button"
                  onClick={() => onSelectSong(song)}
                  className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl"
                  aria-label={`Play ${song.title}`}
                >
                  <Image
                    src={song.image}
                    alt={song.title}
                    fill
                    unoptimized
                    sizes="56px"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition group-hover:opacity-100">
                    <Play size={18} fill="white" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSong(song)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="truncate text-sm font-bold text-white">
                    {song.title}
                  </p>
                  <p className="mt-1 truncate text-xs text-white/45">
                    {song.artist}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(song.id)}
                  aria-label={likedSongs.includes(song.id) ? "Unlike song" : "Like song"}
                  className={`shrink-0 p-2 transition ${
                    likedSongs.includes(song.id)
                      ? "text-pink-400"
                      : "text-white/25 hover:text-pink-400"
                  }`}
                >
                  <Heart size={17} fill={likedSongs.includes(song.id) ? "currentColor" : "none"} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ALBUMS + FAVORITES */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_1fr]">
          <section className="min-w-0 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Your Albums
                </h2>
                <ChevronRight size={19} className="text-white/40" />
              </div>
              <span className="text-xs text-violet-300">{albums.length} albums</span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {albums.slice(0, 6).map((album) => (
                <button
                  type="button"
                  key={album.id}
                  onClick={() => navigate("/album")}
                  className="group min-w-0 text-left"
                >
                  <div className="relative aspect-square overflow-hidden rounded-[19px] border-white/[0.08] bg-white/[0.03]">
                    <Image
                      src={album.cover}
                      alt={album.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 45vw, 180px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 truncate text-sm font-bold text-white">
                    {album.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-white/40">
                    {album.artist}
                  </p>
                </button>
              ))}
            </div>
          </section>

          <section className="min-w-0 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Favorite Songs
                </h2>
                <ChevronRight size={19} className="text-white/40" />
              </div>
              <span className="text-xs text-violet-300">{liked.length} liked</span>
            </div>

            <div className="overflow-hidden rounded-[20px] border-white/[0.07] bg-white/[0.025]">
              {liked.length ? (
                liked.slice(0, 6).map((song) => (
                  <div
                    key={song.id}
                    className="flex items-center gap-3 border-white/[0.05] px-3 py-2 last:border-0"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectSong(song)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/60 hover:bg-violet-500/20 hover:text-white"
                      aria-label={`Play ${song.title}`}
                    >
                      <Play size={13} fill="currentColor" />
                    </button>
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Image src={song.image} alt={song.title} fill unoptimized sizes="40px" className="object-cover" />
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectSong(song)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-xs font-bold text-white">{song.title}</p>
                      <p className="mt-1 truncate text-[11px] text-white/40">{song.artist}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(song.id)}
                      aria-label={`Remove ${song.title} from favorites`}
                      className="p-2 text-pink-400 hover:text-pink-300"
                    >
                      <Heart size={17} fill="currentColor" />
                    </button>
                    <MoreHorizontal size={17} className="text-white/25" />
                  </div>
                ))
              ) : (
                <div className="flex min-h-[180px] flex-col items-center justify-center px-5 text-center">
                  <Heart size={25} className="text-pink-400/60" />
                  <p className="mt-3 text-sm font-semibold text-white/65">
                    No favorite songs yet
                  </p>
                  <p className="mt-1 text-xs text-white/35">
                    Like a track to keep it close.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      <CreatePlaylistModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreate={createPlaylist}
      />
    </>
  );
}
