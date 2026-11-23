"use client";

import {
  AudioLines,
  Clock3,
  Disc3,
  Headphones,
  Sparkles,
} from "lucide-react";

import { albums } from "@/app/data/albums";
import { songs } from "@/app/data/songs";

export default function AlbumHighlights() {
  const album = albums[0];

  const albumSongs = album.songs
    .map((id) => songs.find((song) => song.id === id))
    .filter((song): song is (typeof songs)[number] => Boolean(song));

  const totalSeconds = albumSongs.reduce(
    (total, song) => total + song.duration,
    0
  );

  const duration = `${Math.floor(totalSeconds / 60)}:${String(
    totalSeconds % 60
  ).padStart(2, "0")}`;

  const highlights = [
    { icon: Headphones, value: albumSongs[0]?.streams ?? "—", label: "Lead track streams" },
    { icon: Disc3, value: String(albumSongs.length), label: "Tracks" },
    { icon: Clock3, value: duration, label: "Playable duration" },
    { icon: AudioLines, value: album.genre, label: "Genre" },
  ];

  return (
    <aside className="h-fit rounded-[25px] border border-violet-300/25 bg-[linear-gradient(145deg,rgba(43,17,68,.78),rgba(12,8,24,.96))] p-4 shadow-[0_20px_65px_rgba(0,0,0,.3)] backdrop-blur-2xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-bold text-white">Album Highlights</h2>
        <AudioLines size={20} className="text-fuchsia-300" />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="min-w-0 rounded-2xl border border-violet-300/20 bg-black/25 p-3"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-fuchsia-300/30 bg-fuchsia-500/10 text-fuchsia-200">
                  <Icon size={17} />
                </div>
                <p className="min-w-0 truncate text-sm font-bold text-white">
                  {item.value}
                </p>
              </div>
              <p className="mt-2 text-[10px] text-white/45">{item.label}</p>
            </div>
          );
        })}
      </div>

      <div className="my-4 h-px bg-gradient-to-r from-transparent via-violet-300/25 to-transparent" />

      <div className="flex items-center gap-2">
        <Sparkles size={15} className="text-fuchsia-300" />
        <h3 className="text-xs font-bold text-white">The BECALIVE experience</h3>
      </div>

      <p className="mt-2 text-xs leading-5 text-white/50">
        A cinematic journey built around hope, transformation and the power of
        music.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {["Euphoric", "Cinematic", "Emotional"].map((mood, index) => (
          <span
            key={mood}
            className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold ${
              index === 0
                ? "border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-100"
                : "border-white/15 bg-black/20 text-white/55"
            }`}
          >
            {mood}
          </span>
        ))}
      </div>
    </aside>
  );
}
