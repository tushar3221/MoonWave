"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Play,
  Music2,
} from "lucide-react";

import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";
import { usePlayer } from "@/app/context/AudioProvider";

export default function MoreLikeThis() {
  const {
    playSong,
    playPlaylist,
  } = usePlayer();

  const relatedAlbums = albums.filter(
    (album) => album.id !== albums[0].id,
  );

  const playAlbum = (albumId: string) => {
    const album = albums.find(
      (item) => item.id === albumId,
    );

    if (!album) return;

    const albumSongs = album.songs
      .map((id) =>
        songs.find((song) => song.id === id),
      )
      .filter(Boolean) as typeof songs;

    if (albumSongs.length === 0) return;

    playPlaylist(albumSongs);
    playSong(albumSongs[0]);
  };

  return (
    <section className="space-y-7 pb-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-violet-300/60">
            MoonWave catalog
          </p>

          <div className="mt-2 flex items-center gap-2">
            <h2 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
              More Like This
            </h2>

            <ChevronRight
              size={22}
              className="text-white/25"
            />
          </div>
        </div>

        <span className="text-xs font-semibold text-white/25">
          {relatedAlbums.length} albums
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {relatedAlbums.map((album) => (
          <motion.button
            key={album.id}
            type="button"
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => playAlbum(album.id)}
            className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] text-left shadow-[0_25px_80px_rgba(0,0,0,.35)] backdrop-blur-2xl transition hover:border-white/15"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={album.cover}
                alt={album.title}
                fill
                sizes="(min-width: 1280px) 360px, (min-width: 640px) 45vw, 90vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 backdrop-blur-xl">
                {album.genre}
              </div>

              <div className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-[0_15px_50px_rgba(0,0,0,.4)] transition duration-300 group-hover:opacity-100">
                <Play size={19} fill="currentColor" />
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-xl font-black text-white">
                    {album.title}
                  </h3>

                  <p className="mt-1 text-sm text-white/40">
                    {album.artist}
                  </p>
                </div>

                <Music2
                  size={17}
                  className="mt-1 shrink-0 text-white/20"
                />
              </div>

              <div className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
                <span>{album.year}</span>
                <span>•</span>
                <span>{album.duration}</span>
                <span>•</span>
                <span>{album.songs.length} tracks</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
