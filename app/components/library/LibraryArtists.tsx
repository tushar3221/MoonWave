"use client";

import Image from "next/image";
import {
  CheckCircle2,
  ExternalLink,
  Headphones,
  Play,
  Sparkles,
  Users,
  Disc3,
} from "lucide-react";

import { artists } from "@/app/data/artists";
import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";

export default function LibraryArtists() {
  const { playSong, currentSong, isPlaying } = usePlayer();

  const artist = artists[0];

  if (!artist) {
    return (
      <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-10 text-white">
        <p className="text-sm text-white/45">
          No artists available.
        </p>
      </section>
    );
  }

  const artistAlbums = artist.albums
    .map((albumId) => albums.find((album) => album.id === albumId))
    .filter(Boolean);

  const artistSongs = artist.songs
    .map((songId) => songs.find((song) => song.id === songId))
    .filter(Boolean);

  return (
    <section className="space-y-10">

      {/* =====================================================
          SECTION HEADER
      ===================================================== */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-violet-300/60">
            Your collection
          </p>

          <div className="mt-2 flex items-center gap-3">
            <h2 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
              Artists
            </h2>

            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/45">
              {artists.length}
            </span>
          </div>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/35">
            Artists shaping the sound of your MoonWave universe.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
          <Sparkles className="h-4 w-4 text-violet-300/70" />
          Artist space
        </div>
      </div>

      {/* =====================================================
          ARTIST HERO
      ===================================================== */}

      <div
        className="relative overflow-hidden rounded-[32px] border border-white/10"
        style={{
          boxShadow: `0 0 100px ${artist.theme.primary}18`,
        }}
      >
        {/* Cover */}
        <div className="absolute inset-0">
          <Image
            src={artist.cover}
            alt={`${artist.name} cover`}
            fill
            className="object-cover opacity-55"
            sizes="(min-width: 1280px) 78vw, 100vw"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070b] via-transparent to-black/20" />
        </div>

        {/* Theme glow */}
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-25"
          style={{
            background: artist.theme.primary,
          }}
        />

        <div
          className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full blur-3xl opacity-20"
          style={{
            background: artist.theme.secondary,
          }}
        />

        {/* Hero content */}
        <div className="relative min-h-[430px] p-6 sm:p-8 lg:p-10">
          <div className="flex h-full flex-col justify-end">

            <div className="flex flex-col gap-7 sm:flex-row sm:items-end">

              {/* Avatar */}
              <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border border-white/20 bg-black/40 shadow-2xl sm:h-44 sm:w-44">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  fill
                  className="object-cover"
                  sizes="176px"
                />

                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
              </div>

              {/* Artist information */}
              <div className="min-w-0 flex-1">

                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-violet-300/80">
                  <span>Artist</span>

                  {artist.verified && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-white/25" />

                      <CheckCircle2 className="h-4 w-4 fill-violet-400/20 text-violet-300" />

                      <span>Verified</span>
                    </>
                  )}
                </div>

                <h3 className="mt-3 text-5xl font-black tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
                  {artist.name}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
                  {artist.biography}
                </p>

                {/* Stats */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs font-semibold text-white/55 backdrop-blur-xl">
                    <Users className="h-3.5 w-3.5 text-violet-300/70" />
                    {artist.followers} followers
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-xs font-semibold text-white/55 backdrop-blur-xl">
                    <Headphones className="h-3.5 w-3.5 text-cyan-300/70" />
                    {artist.monthlyListeners} monthly listeners
                  </span>
                </div>

              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">

              {artistSongs[0] && (
                <button
                  type="button"
                  onClick={() => playSong(artistSongs[0]!)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-black transition hover:scale-[1.02]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Play artist
                </button>
              )}

              {artist.socials.instagram && (
                <a
                  href={artist.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-3 text-xs font-semibold text-white/55 backdrop-blur-xl transition hover:border-white/20 hover:text-white"
                >
                  <span className="text-[10px] font-black tracking-tight">
                    IG
                  </span>
                  Instagram
                  <ExternalLink className="h-3 w-3 text-white/25" />
                </a>
              )}

              {artist.socials.youtube && (
                <a
                  href={artist.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-3 text-xs font-semibold text-white/55 backdrop-blur-xl transition hover:border-white/20 hover:text-white"
                >
                  YouTube
                  <ExternalLink className="h-3 w-3 text-white/25" />
                </a>
              )}

            </div>

          </div>
        </div>
      </div>

      {/* =====================================================
          GENRES
      ===================================================== */}

      <div className="rounded-[28px] border border-white/10 bg-white/[0.035] p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-300/70" />

          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/30">
            Sound identity
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {artist.genres.map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/55"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>

      {/* =====================================================
          ALBUMS
      ===================================================== */}

      <div className="space-y-5">

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300/60">
              Discography
            </p>

            <h3 className="mt-2 text-2xl font-black tracking-[-0.04em] text-white sm:text-3xl">
              Albums
            </h3>
          </div>

          <span className="text-xs font-semibold text-white/25">
            {artistAlbums.length} albums
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {artistAlbums.map((album) => {
            if (!album) return null;

            return (
              <div
                key={album.id}
                className="group overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.055]"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={album.cover}
                    alt={album.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes="(min-width: 1280px) 27vw, (min-width: 768px) 42vw, 90vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-white/60 backdrop-blur-xl">
                      {album.genre}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-xl font-black tracking-[-0.03em] text-white">
                        {album.title}
                      </h4>

                      <p className="mt-1 text-sm text-white/40">
                        {album.year}
                      </p>
                    </div>

                    <Disc3 className="mt-1 h-5 w-5 text-white/15" />
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/25">
                    <span>{album.songs.length} tracks</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span>{album.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* =====================================================
          TOP SONGS
      ===================================================== */}

      <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.035]">

        <div className="flex items-end justify-between gap-4 border-b border-white/[0.07] px-6 py-6 sm:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300/60">
              Most played
            </p>

            <h3 className="mt-2 text-2xl font-black tracking-[-0.04em] text-white sm:text-3xl">
              Top songs
            </h3>
          </div>

          <span className="text-xs font-semibold text-white/25">
            {artistSongs.length} tracks
          </span>
        </div>

        <div className="divide-y divide-white/[0.06]">

          {artistSongs.map((song, index) => {
            if (!song) return null;

            const isCurrent = currentSong?.id === song.id;

            return (
              <button
                key={song.id}
                type="button"
                onClick={() => playSong(song)}
                className="group flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-white/[0.035] sm:px-8"
              >
                <span className="w-7 text-xs font-semibold text-white/20">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src={song.image}
                    alt={song.title}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                    <Play className="h-4 w-4 fill-white text-white" />
                  </div>
                </div>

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
                    {song.album}
                  </p>
                </div>

                <span className="hidden text-xs text-white/25 sm:block">
                  {song.genre}
                </span>

                <span className="text-xs text-white/25">
                  {song.durationLabel}
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.025]">
                  {isCurrent && isPlaying ? (
                    <span className="text-[9px] text-violet-300">
                      ●
                    </span>
                  ) : (
                    <Play className="h-3.5 w-3.5 text-white/35" />
                  )}
                </span>
              </button>
            );
          })}

        </div>
      </div>

      {/* Bottom breathing room */}
      <div className="h-8" />

    </section>
  );
}
