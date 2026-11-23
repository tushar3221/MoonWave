"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Disc3, ChevronRight } from "lucide-react";

import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";

export default function AlbumsGrid() {
  const { playPlaylist } = usePlayer();

  const artistAlbums = albums.filter(
    (album) => album.artist === "Moon Gupta",
  );

  const handlePlayAlbum = (albumId: string) => {
    const album = albums.find(
      (item) => item.id === albumId,
    );

    if (!album) return;

    const albumSongs = album.songs
      .map((id) =>
        songs.find((song) => song.id === id),
      )
      .filter(Boolean) as typeof songs;

    if (albumSongs.length > 0) {
      playPlaylist(albumSongs);
    }
  };

  return (
    <section className="space-y-7">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-violet-300/60">
            MoonWave catalog
          </p>

          <div className="mt-2 flex items-center gap-2">
            <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Albums
            </h2>

            <ChevronRight
              size={22}
              className="text-white/25"
            />
          </div>
        </div>

        <span className="text-xs font-semibold text-white/25">
          {artistAlbums.length} albums
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {artistAlbums.map((album, index) => (
          <motion.button
            key={album.id}
            type="button"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.985 }}
            onClick={() =>
              handlePlayAlbum(album.id)
            }
            className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.025] text-left transition hover:border-violet-400/20 hover:bg-white/[0.045]"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={album.cover}
                alt={album.title}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/65 backdrop-blur-xl">
                {album.genre}
              </div>

              <div className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-xl transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Play
                  size={17}
                  fill="currentColor"
                />
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2">
                <Disc3
                  size={14}
                  className="text-violet-300/70"
                />

                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/25">
                  Album • {album.year}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-black tracking-[-0.025em] text-white">
                {album.title}
              </h3>

              <p className="mt-1 line-clamp-2 text-sm leading-6 text-white/35">
                {album.description}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
