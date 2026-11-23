"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Disc3,
  Headphones,
  Play,
  Sparkles,
} from "lucide-react";

import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";

export default function LibraryAlbums() {
  const { playSong, currentSong, isPlaying } = usePlayer();
  const [selectedAlbumId, setSelectedAlbumId] = useState(albums[0]?.id ?? "");

  const selectedAlbum = useMemo(
    () => albums.find((album) => album.id === selectedAlbumId) ?? albums[0],
    [selectedAlbumId]
  );

  if (!selectedAlbum) {
    return (
      <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-10 text-white">
        <p className="text-sm text-white/45">No albums available.</p>
      </section>
    );
  }

  const selectedSongs = selectedAlbum.songs
    .map((songId) => songs.find((song) => song.id === songId))
    .filter(Boolean);

  const playFirstAvailableSong = () => {
    const firstSong = selectedSongs[0];

    if (firstSong) {
      playSong(firstSong);
    }
  };

  return (
    <section className="space-y-10">
      {/* Section heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-violet-300/60">
            Your collection
          </p>

          <div className="mt-2 flex items-center gap-3">
            <h2 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
              Albums
            </h2>

            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/45">
              {albums.length}
            </span>
          </div>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/35">
            Complete worlds of sound, collected in one place.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
          <Disc3 className="h-4 w-4 text-violet-300/70" />
          MoonWave catalog
        </div>
      </div>

      {/* Album cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {albums.map((album) => {
          const isSelected = album.id === selectedAlbum.id;
          const availableSongs = album.songs.filter((songId) =>
            songs.some((song) => song.id === songId)
          );

          return (
            <button
              key={album.id}
              type="button"
              onClick={() => setSelectedAlbumId(album.id)}
              className={[
                "group relative overflow-hidden rounded-[28px] border text-left transition-all duration-300",
                isSelected
                  ? "border-violet-400/35 bg-white/[0.07] shadow-[0_0_55px_rgba(124,58,237,0.14)]"
                  : "border-white/10 bg-white/[0.035] hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.055]",
              ].join(" ")}
            >
              {/* Ambient glow */}
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full blur-3xl opacity-20"
                style={{
                  background: `radial-gradient(circle, ${album.theme.primary}, transparent 70%)`,
                }}
              />

              {/* Artwork */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={album.cover}
                  alt={album.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.045]"
                  sizes="(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 92vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                {/* Top metadata */}
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/65 backdrop-blur-xl">
                    {album.genre}
                  </span>
                </div>

                {/* Play */}
                <div className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white opacity-0 backdrop-blur-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </div>
              </div>

              {/* Card information */}
              <div className="relative p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-xl font-black tracking-[-0.03em] text-white">
                      {album.title}
                    </h3>

                    <p className="mt-1 text-sm text-white/45">
                      {album.artist}
                    </p>
                  </div>

                  <span className="shrink-0 pt-1 text-xs font-semibold text-white/25">
                    {album.year}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/30">
                  <span>{album.songs.length} tracks</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <span>{album.duration}</span>

                  {availableSongs.length > 0 && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-white/20" />
                      <span className="text-violet-300/60">Playable</span>
                    </>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected album */}
      <div
        className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.035]"
        style={{
          boxShadow: `0 0 80px ${selectedAlbum.theme.primary}12`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 15% 20%, ${selectedAlbum.theme.primary}30, transparent 38%), radial-gradient(circle at 85% 80%, ${selectedAlbum.theme.secondary}22, transparent 42%)`,
          }}
        />

        <div className="relative grid gap-8 p-6 md:grid-cols-[220px_1fr] md:p-8 lg:grid-cols-[260px_1fr]">
          {/* Selected artwork */}
          <div className="relative aspect-square overflow-hidden rounded-[24px] border border-white/10 shadow-2xl">
            <Image
              src={selectedAlbum.cover}
              alt={selectedAlbum.title}
              fill
              className="object-cover"
              sizes="260px"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
          </div>

          {/* Details */}
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-violet-300/70">
              <Sparkles className="h-3.5 w-3.5" />
              Selected album
            </div>

            <h3 className="mt-3 text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl">
              {selectedAlbum.title}
            </h3>

            <p className="mt-2 text-base font-medium text-white/55">
              {selectedAlbum.artist}
              <span className="mx-2 text-white/20">•</span>
              {selectedAlbum.year}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                {selectedAlbum.genre}
              </span>

              <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                {selectedAlbum.duration}
              </span>

              <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                {selectedAlbum.songs.length} tracks
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/40">
              {selectedAlbum.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={playFirstAvailableSong}
                disabled={selectedSongs.length === 0}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-black transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Play className="h-4 w-4 fill-current" />
                Play album
              </button>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-white/45">
                <Headphones className="h-4 w-4" />
                {selectedSongs.length > 0
                  ? `${selectedSongs.length} playable now`
                  : "Tracks coming soon"}
              </div>
            </div>
          </div>
        </div>

        {/* Track area */}
        <div className="relative border-t border-white/10">
          <div className="px-6 py-5 md:px-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/25">
                  Album tracks
                </p>
                <h4 className="mt-1 text-lg font-bold text-white">
                  {selectedAlbum.title}
                </h4>
              </div>

              <span className="text-xs text-white/25">
                {selectedAlbum.songs.length} total
              </span>
            </div>
          </div>

          {selectedSongs.length > 0 ? (
            <div className="divide-y divide-white/[0.06]">
              {selectedSongs.map((song, index) => {
                if (!song) return null;

                const isCurrent = currentSong?.id === song.id;

                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => playSong(song)}
                    className="flex w-full items-center gap-4 px-6 py-4 text-left transition hover:bg-white/[0.035] md:px-8"
                  >
                    <span className="w-6 text-xs font-semibold text-white/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm font-semibold ${
                          isCurrent
                            ? "text-violet-300"
                            : "text-white/80"
                        }`}
                      >
                        {song.title}
                      </p>

                      <p className="mt-0.5 truncate text-xs text-white/30">
                        {song.artist}
                      </p>
                    </div>

                    <span className="text-xs text-white/25">
                      {song.durationLabel}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                      {isCurrent && isPlaying ? (
                        <span className="text-[9px] text-violet-300">●</span>
                      ) : (
                        <Play className="h-3.5 w-3.5 text-white/45" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="px-6 pb-8 md:px-8">
              <div className="rounded-2xl border border-dashed border-white/10 bg-black/15 px-6 py-8 text-center">
                <p className="text-sm font-semibold text-white/45">
                  Album track metadata is ready.
                </p>
                <p className="mt-1 text-xs text-white/25">
                  These tracks are not currently present in the active song
                  catalog.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom breathing room */}
      <div className="h-8" />
    </section>
  );
}
