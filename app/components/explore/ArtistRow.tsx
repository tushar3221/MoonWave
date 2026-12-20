"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronRight,
  Headphones,
  Play,
} from "lucide-react";

import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";
import type { Song } from "@/app/types/song";

const artists = [
  {
    name: "Moon Gupta",
    fallback: "/covers/becalive-official.png",
    followers: "2.4M Followers",
  },
  {
    name: "Michael Jackson",
    fallback: "/covers/eclipse.jpg",
    followers: "31M Followers",
  },
  {
    name: "The Weeknd",
    fallback: "/covers/infinity.jpg",
    followers: "18M Followers",
  },
  {
    name: "Daft Punk",
    fallback: "/covers/neon.jpg",
    followers: "12M Followers",
  },
  {
    name: "Hans Zimmer",
    fallback: "/covers/awaken.jpg",
    followers: "9M Followers",
  },
  {
    name: "ODESZA",
    fallback: "/covers/becalive-official.png",
    followers: "6M Followers",
  },
];

export default function ArtistRow() {
  const { playSong, playPlaylist } = usePlayer();

  const findArtistSongs = (artistName: string): Song[] =>
    songs.filter(
      (song) =>
        song.artist.toLowerCase().includes(artistName.toLowerCase()) ||
        artistName.toLowerCase().includes(song.artist.toLowerCase())
    );

  const resolveArtwork = (artistName: string, fallback: string) => {
    const match = findArtistSongs(artistName)[0];
    return match?.image ?? fallback;
  };

  const handleSelectArtist = (artistName: string) => {
    const matched = findArtistSongs(artistName);
    if (matched.length > 1) {
      playPlaylist(matched);
    } else if (matched[0]) {
      playSong(matched[0]);
    } else if (songs[0]) {
      playSong(songs[0]);
    }
  };

  return (
    <section className="space-y-6">
      {/* HEADER */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-violet-400/20 bg-violet-400/10">
              <Headphones size={14} className="text-violet-300" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/30">
              Artists to discover
            </span>
          </div>

          <Link href="/artist" className="group inline-flex items-center gap-2">
            <h2 className="text-[1.9rem] font-black tracking-[-0.045em] text-white sm:text-[2.15rem]">
              Popular artists
            </h2>

            <ChevronRight
              size={25}
              strokeWidth={2.5}
              className="text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
            />
          </Link>

          <p className="mt-1 text-sm font-medium text-white/35">
            Voices shaping the sound of MoonWave
          </p>
        </div>

        <Link
          href="/artist"
          className="group hidden items-center gap-2 rounded-full border-white/[0.07] bg-white/[0.025] px-4 py-2.5 text-xs font-semibold text-white/40 transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/[0.06] hover:text-white sm:flex"
        >
          View all
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {/* ARTIST RAIL */}
      <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-none sm:gap-7">
        {artists.map((artist, index) => (
          <motion.button
            key={artist.name}
            type="button"
            onClick={() => handleSelectArtist(artist.name)}
            whileHover={{ y: -7 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="group relative w-[150px] shrink-0 text-center sm:w-[165px]"
          >
            {/* ARTIST IMAGE */}
            <div className="relative mx-auto aspect-square w-full max-w-[165px] overflow-hidden rounded-full border-white/[0.09] bg-white/[0.025] p-1 shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition-all duration-500 group-hover:border-cyan-300/35 group-hover:shadow-[0_24px_75px_rgba(139,92,246,0.22)]">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image
                  src={resolveArtwork(artist.name, artist.fallback)}
                  alt={artist.name}
                  fill
                  sizes="165px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.08]" />

                {/* HOVER PLAY */}
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white shadow-[0_12px_40px_rgba(139,92,246,0.45)]">
                    <Play size={16} fill="currentColor" className="ml-0.5" />
                  </span>
                </span>
              </div>
            </div>

            {/* NAME */}
            <div className="mt-4 flex items-center justify-center gap-1.5">
              <h3 className="truncate text-[14px] font-bold tracking-[-0.01em] text-white">
                {artist.name}
              </h3>

              <BadgeCheck
                size={15}
                strokeWidth={2.5}
                className="shrink-0 text-cyan-400"
              />
            </div>

            {/* FOLLOWERS */}
            <p className="mt-1.5 text-[11px] font-medium text-white/35">
              {artist.followers}
            </p>

            {/* INDEX */}
            <span className="mt-2 inline-block text-[8px] font-bold uppercase tracking-[0.2em] text-white/15 transition-colors duration-300 group-hover:text-cyan-300/60">
              0{index + 1}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
