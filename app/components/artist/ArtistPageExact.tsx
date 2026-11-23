
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Disc3,
  Globe2,
  Headphones,
  Heart,
  MoreHorizontal,
  Music2,
  Play,
  UserPlus,
  UsersRound,
} from "lucide-react";

import { usePlayer } from "@/app/context/AudioProvider";
import { songs } from "@/app/data/songs";
import { albums } from "@/app/data/albums";

const popularTitles = ["BECALIVE", "BECALIVE (Live)"];

const popularSongs = popularTitles
  .map((title) => songs.find((song) => song.title === title))
  .filter((song): song is (typeof songs)[number] => Boolean(song));

const artistStats = [
  { icon: UsersRound, value: "Independent", label: "Artist" },
  { icon: Headphones, value: "Original Music", label: "Sound" },
  { icon: Music2, value: "Pop • Electronic", label: "Genres" },
  { icon: Globe2, value: "India", label: "Origin" },
  { icon: CalendarDays, value: "2026", label: "Artist Era" },
];

const genres = [
  "Cinematic Pop",
  "Electronic",
  "Synthwave",
  "Alternative Pop",
];

function ArtistArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image
        src="/artist/moonwave-artist-hero-v3.png"
        alt=""
        fill
        priority
        sizes="(max-width: 1024px) 100vw, calc(100vw - 306px)"
        className="object-cover object-[62%_center]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,#07030d_0%,rgba(7,3,13,.94)_22%,rgba(7,3,13,.68)_42%,rgba(7,3,13,.08)_68%,rgba(7,3,13,.12)_100%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_48%,rgba(147,51,234,.20),transparent_42%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(91,33,182,.22),transparent_42%)]" />

      <div className="absolute inset-y-5 right-[205px] w-px bg-gradient-to-b from-transparent via-violet-300/45 to-transparent shadow-[0_0_12px_rgba(168,85,247,.6)]" />

      <div className="absolute right-[225px] top-1/2 w-[135px] -translate-y-1/2 rotate-[-8deg] text-center max-lg:hidden">
        <p className="font-serif text-[33px] font-medium italic leading-[0.94] tracking-[-0.045em] text-white drop-shadow-[0_0_24px_rgba(217,70,239,.9)]">
          Music
          <br />
          Changes
          <br />
          Lives.
        </p>
        <div className="ml-auto mt-3 h-[2px] w-24 rotate-[-15deg] bg-gradient-to-r from-transparent via-fuchsia-300 to-fuchsia-400 shadow-[0_0_18px_rgba(217,70,239,.95)]" />
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof UsersRound;
  value: string;
  label: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-fuchsia-300/20 bg-[#100b20]/80 text-fuchsia-200">
        <Icon size={17} strokeWidth={1.7} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-[11px] font-bold leading-tight text-white">
          {value}
        </p>
        <p className="mt-1 truncate text-[9px] text-white/50">
          {label}
        </p>
      </div>
    </div>
  );
}

export default function ArtistPageExact() {
  const { playSong } = usePlayer();

  const [following, setFollowing] = useState(false);
  const [likedSongs, setLikedSongs] = useState<string[]>([]);

  const toggleLike = (id: string) => {
    setLikedSongs((current) =>
      current.includes(id)
        ? current.filter((songId) => songId !== id)
        : [...current, id]
    );
  };

  const shareArtist = async () => {
    const url = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: "Moon Gupta",
        text: "Music For A Brighter Tomorrow",
        url,
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
    }
  };

  const artistAlbums = albums.filter(
    (album) => album.artist === "Moon Gupta"
  );

  return (
    <div className="w-full space-y-3 pb-8">

      {/* ARTIST HERO */}

      <section className="relative mx-3 mt-2 h-[346px] min-h-[346px] overflow-hidden rounded-[22px] border border-violet-400/25 bg-[#080512] shadow-[0_18px_65px_rgba(0,0,0,.35),0_0_35px_rgba(139,92,246,.09)]">

        <ArtistArtwork />

        <div className="relative z-10 grid h-full min-h-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_210px]">

          {/* ARTIST INFORMATION */}

          <div className="flex min-w-0 flex-col justify-center px-6 py-3 sm:px-8 lg:pr-4">

            <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.32em] text-fuchsia-100">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_13px_rgba(34,211,238,.95)]" />
              Verified Artist
              <BadgeCheck
                size={16}
                className="fill-cyan-400 text-[#07101b]"
              />
            </div>

            <h1 className="mt-2 text-[clamp(3rem,4.6vw,4.1rem)] font-black leading-[0.94] tracking-[-0.075em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,.4)]">
              Moon Gupta
            </h1>

            <div className="mt-3">
              <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-fuchsia-100">
                Music For A Brighter Tomorrow
              </p>
              <div className="mt-2 h-[2px] w-[78px] bg-gradient-to-r from-fuchsia-400 to-violet-400 shadow-[0_0_12px_rgba(217,70,239,.75)]" />
            </div>

            <p className="mt-2 max-w-[500px] text-[12px] leading-[1.6] text-white/80 sm:text-[13px]">
              Independent artist and creator of the MoonWave musical
              universe. Blending cinematic storytelling, electronic
              production, expressive pop melodies and futuristic sound
              design into original music.
            </p>

            <div className="mt-2 flex flex-wrap gap-2">
              {genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-white/20 bg-[#080512]/65 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.13em] text-white/85 backdrop-blur-md"
                >
                  {genre}
                </span>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">

              <button
                type="button"
                onClick={() => {
                  const first = popularSongs[0];
                  if (first) playSong(first);
                }}
                className="inline-flex h-[41px] items-center gap-2.5 rounded-full border border-fuchsia-300/50 bg-gradient-to-r from-violet-500 via-fuchsia-600 to-fuchsia-500 px-6 text-[12px] font-bold text-white shadow-[0_0_25px_rgba(192,38,211,.4)] transition hover:scale-[1.03]"
              >
                <Play size={15} fill="currentColor" />
                Play Artist
              </button>

              <button
                type="button"
                onClick={() => setFollowing((value) => !value)}
                aria-pressed={following}
                className={`inline-flex h-[41px] items-center gap-2 rounded-full border px-5 text-[12px] font-semibold transition ${
                  following
                    ? "border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-100"
                    : "border-white/25 bg-black/40 text-white hover:bg-white/10"
                }`}
              >
                <UserPlus size={15} />
                {following ? "Following" : "Follow"}
              </button>

              <button
                type="button"
                onClick={shareArtist}
                aria-label="Share artist"
                className="flex h-[41px] w-[41px] items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition hover:border-fuchsia-300/50 hover:bg-white/10"
              >
                <MoreHorizontal size={20} />
              </button>

            </div>
          </div>

          {/* ARTIST DETAILS */}

          <aside className="relative z-20 flex flex-col justify-center gap-2.5 border-t border-white/10 bg-[#090615]/45 px-5 py-5 backdrop-blur-[3px] lg:my-5 lg:border-l lg:border-t-0 lg:bg-[#090615]/25 lg:px-3 lg:py-2">
            {artistStats.map((stat) => (
              <Stat key={stat.label} {...stat} />
            ))}
          </aside>

        </div>
      </section>

      {/* POPULAR SONGS */}

      <section className="px-3 pb-1 pt-1 sm:px-5 lg:px-6">

        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.34em] text-fuchsia-300">
              Releases
            </p>
            <h2 className="mt-1 flex items-center gap-2 text-[25px] font-bold leading-tight tracking-[-0.055em] text-white">
              Popular Songs
              <span className="text-fuchsia-400">›</span>
            </h2>
          </div>

          <span className="pb-1 text-[10px] text-white/45">
            {popularSongs.length} Releases
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">

          {popularSongs.map((song, index) => {
            const isLiked = likedSongs.includes(song.id);

            return (
              <div
                key={song.id}
                className="group flex h-[72px] min-w-0 items-center gap-3 rounded-[16px] border border-fuchsia-400/45 bg-gradient-to-r from-[#170b29] via-[#0d0918] to-[#090812] px-3 shadow-[0_0_15px_rgba(168,85,247,.10)] transition hover:border-fuchsia-300 hover:shadow-[0_0_26px_rgba(192,38,211,.25)] sm:gap-4 sm:px-4"
              >
                <span className="w-5 shrink-0 text-center text-[11px] font-bold text-fuchsia-200">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => playSong(song)}
                  aria-label={`Play ${song.title}`}
                  className="relative h-[49px] w-[49px] shrink-0 overflow-hidden rounded-[10px] border border-white/10"
                >
                  <Image
                    src={song.image}
                    alt={song.title}
                    fill
                    sizes="49px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => playSong(song)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="truncate text-[13px] font-bold text-white">
                    {song.title}
                  </p>
                  <p className="mt-1 text-[10px] text-white/50">
                    Moon Gupta
                  </p>
                </button>

                <span className="hidden shrink-0 text-[11px] text-white/60 sm:block">
                  {song.durationLabel || "5:53"}
                </span>

                <button
                  type="button"
                  onClick={() => toggleLike(song.id)}
                  aria-label={isLiked ? "Unlike song" : "Like song"}
                  aria-pressed={isLiked}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                    isLiked
                      ? "text-fuchsia-400"
                      : "text-white/60 hover:text-fuchsia-300"
                  }`}
                >
                  <Heart
                    size={18}
                    fill={isLiked ? "currentColor" : "none"}
                  />
                </button>

                <button
                  type="button"
                  onClick={shareArtist}
                  aria-label={`Share ${song.title}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center text-white/55 transition hover:text-white"
                >
                  <MoreHorizontal size={19} />
                </button>
              </div>
            );
          })}

        </div>
      </section>

      {/* ALBUMS */}

      <section className="px-3 pb-5 pt-1 sm:px-5 lg:px-6">

        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.34em] text-fuchsia-300">
              Discography
            </p>
            <h2 className="mt-1 flex items-center gap-2 text-[25px] font-bold tracking-[-0.045em] text-white">
              Albums
              <span className="text-fuchsia-400">›</span>
            </h2>
          </div>

          <span className="text-[10px] text-white/45">
            {artistAlbums.length} Releases
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

          {artistAlbums.slice(0, 3).map((album) => (
            <article
              key={album.id}
              className="group min-w-0 overflow-hidden rounded-[17px] border border-violet-400/30 bg-gradient-to-b from-[#171020] to-[#080710] transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/70 hover:shadow-[0_0_28px_rgba(168,85,247,.15)]"
            >
              <div className="relative aspect-[2/1] overflow-hidden">
                <Image
                  src={album.cover}
                  alt={album.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                  {album.genre}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    const firstSong = songs.find((song) =>
                      album.songs.includes(song.id)
                    );
                    if (firstSong) playSong(firstSong);
                  }}
                  aria-label={`Play ${album.title}`}
                  className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-black/65 text-white shadow-lg backdrop-blur-md transition hover:scale-110 hover:bg-fuchsia-600"
                >
                  <Play size={15} fill="currentColor" />
                </button>
              </div>

              <div className="px-3 pb-3 pt-2.5">
                <p className="truncate text-[13px] font-bold text-white">
                  {album.title}
                </p>
                <p className="mt-1 text-[10px] text-white/50">
                  {album.year} • Album
                </p>
              </div>
            </article>
          ))}

          {/* COMING SOON */}

          <article className="flex min-h-[185px] flex-col items-center justify-center rounded-[17px] border border-dashed border-fuchsia-400/35 bg-[radial-gradient(circle_at_50%_25%,rgba(147,51,234,.17),transparent_55%),linear-gradient(145deg,#160c24,#080710)] text-center">

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-fuchsia-300/30 bg-fuchsia-500/10 text-fuchsia-200 shadow-[0_0_25px_rgba(192,38,211,.15)]">
              <Disc3 size={23} strokeWidth={1.5} />
            </div>

            <p className="mt-3 text-[13px] font-bold text-white">
              The Next Chapter
            </p>

            <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.24em] text-fuchsia-200/65">
              Coming Soon
            </p>

          </article>

        </div>
      </section>

    </div>
  );
}
