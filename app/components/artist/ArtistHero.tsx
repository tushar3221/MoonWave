"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Play,
  UserPlus,
  MoreHorizontal,
  Headphones,
  Music2,
  Disc3,
} from "lucide-react";
import { usePlayer } from "@/app/context/AudioProvider";
import { songs } from "@/app/data/songs";

const popularTitles = [
  "BECALIVE",
  "BECALIVE (Live)",
];

const popularSongs = popularTitles
  .map((title) => songs.find((song) => song.title === title))
  .filter(Boolean);

export default function ArtistHero() {
  const { playSong } = usePlayer();

  const playArtist = () => {
    if (popularSongs.length > 0) {
      playSong(popularSongs[0]!);
    }
  };

  return (
    <section className="relative overflow-hidden rounded-[34px] border border-white/[0.09] bg-[#05050d] shadow-[0_40px_120px_rgba(0,0,0,.45)]">

      {/* CINEMATIC SPACE BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(72,49,160,.34),transparent_34%),radial-gradient(circle_at_58%_70%,rgba(110,46,180,.20),transparent_35%),linear-gradient(115deg,#04040a_0%,#080719_48%,#090516_100%)]" />

        <div className="absolute inset-0 opacity-70">
          <div className="absolute left-[8%] top-[18%] h-1 w-1 rounded-full bg-white/50" />
          <div className="absolute left-[34%] top-[28%] h-1 w-1 rounded-full bg-violet-200/60" />
          <div className="absolute left-[54%] top-[15%] h-1 w-1 rounded-full bg-white/50" />
          <div className="absolute right-[31%] top-[22%] h-1 w-1 rounded-full bg-white/50" />
          <div className="absolute right-[15%] top-[12%] h-1 w-1 rounded-full bg-violet-200/60" />
          <div className="absolute right-[20%] bottom-[24%] h-1 w-1 rounded-full bg-white/40" />
        </div>

        {/* MOON ATMOSPHERE */}
        <motion.div
          animate={{
            scale: [1, 1.035, 1],
            opacity: [0.38, 0.52, 0.38],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[12%] top-[2%] h-[510px] w-[510px] rounded-full bg-violet-500/[0.18] blur-[105px]"
        />

        {/* MOON */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[8%] top-[1%] h-[500px] w-[500px] overflow-hidden rounded-full shadow-[0_0_100px_rgba(112,82,255,.28),0_40px_140px_rgba(0,0,0,.72)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_34%_27%,#ffffff_0%,#d9d7e7_17%,#aaa9bd_36%,#68687d_60%,#29293c_82%,#0b0b14_100%)]" />

          <div className="absolute left-[18%] top-[25%] h-16 w-24 rounded-full bg-black/10 blur-[7px]" />
          <div className="absolute right-[20%] top-[34%] h-24 w-28 rounded-full bg-black/10 blur-[9px]" />
          <div className="absolute left-[31%] bottom-[20%] h-20 w-28 rounded-full bg-black/10 blur-[8px]" />
          <div className="absolute right-[29%] bottom-[28%] h-12 w-16 rounded-full bg-black/10 blur-[6px]" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_72%,rgba(139,92,246,.34),transparent_36%),linear-gradient(135deg,rgba(255,255,255,.20),transparent_38%,rgba(15,23,42,.42))]" />

          <div className="absolute inset-[2px] rounded-full border border-white/30" />

          <div className="absolute left-[12%] top-[9%] h-[30%] w-[42%] rounded-full bg-white/20 blur-[30px]" />
        </motion.div>

        {/* ORBIT RINGS */}
        <div className="absolute right-[8%] top-[1%] h-[500px] w-[500px] rounded-full border border-violet-300/[0.10]" />
        <div className="absolute right-[4%] top-[-3%] h-[560px] w-[560px] rounded-full border border-white/[0.035]" />

        {/* PURPLE CLOUD GLOW */}
        <div className="absolute bottom-[-18%] right-[20%] h-[260px] w-[520px] rounded-full bg-violet-600/[0.14] blur-[90px]" />

      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 min-h-[500px] px-8 pb-8 pt-9 sm:px-10 lg:px-12">

        <div className="grid min-h-[440px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px]">

          {/* LEFT */}
          <div className="flex max-w-[760px] flex-col justify-start">

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.30em] text-white/85">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.8)]" />
                Verified Artist
              </span>

              <BadgeCheck
                size={17}
                className="fill-cyan-400 text-cyan-950"
              />
            </div>

            <h1 className="mt-4 max-w-[760px] text-[clamp(4rem,7vw,6.7rem)] font-black leading-[0.88] tracking-[-0.055em] text-white">
              Moon Gupta
            </h1>

            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.40em] text-fuchsia-200">
              Music For A Brighter Tomorrow
            </p>

            <p className="mt-5 max-w-[650px] text-[15px] leading-7 text-white/75">
              Moon Gupta is an independent artist and creator of the
              Music2030 universe. His music blends cinematic storytelling,
              electronic production, pop melodies, and futuristic sound
              design.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Cinematic Pop",
                "Electronic",
                "Synthwave",
                "Alternative Pop",
              ].map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-white/[0.13] bg-black/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.20em] text-white/80 backdrop-blur-xl"
                >
                  {genre}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={playArtist}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-8 text-sm font-bold text-white shadow-[0_15px_40px_rgba(139,92,246,.35)] transition hover:scale-[1.02]"
              >
                <Play size={19} fill="currentColor" />
                Play Artist
              </button>

              <button
                type="button"
                className="inline-flex h-14 items-center gap-3 rounded-full border border-white/[0.16] bg-white/[0.045] px-8 text-sm font-semibold text-white/90 backdrop-blur-xl transition hover:bg-white/[0.08]"
              >
                <UserPlus size={18} />
                Follow
              </button>

              <button
                type="button"
                aria-label="More artist options"
                className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.045] text-white/80 backdrop-blur-xl transition hover:bg-white/[0.08]"
              >
                <MoreHorizontal size={20} />
              </button>
            </div>

          </div>

          {/* RIGHT STATS */}
          <div className="relative z-20 mt-8 flex flex-col gap-5 lg:mt-2">

            {[
              {
                icon: Headphones,
                value: "2.4M",
                label: "Monthly Listeners",
              },
              {
                icon: Music2,
                value: "148M",
                label: "Total Streams",
              },
              {
                icon: Music2,
                value: "Pop • Electronic",
                label: "Genres",
              },
              {
                icon: Disc3,
                value: "India",
                label: "Country",
              },
              {
                icon: Disc3,
                value: "2026",
                label: "Joined",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-violet-400/20 bg-black/30 text-fuchsia-300 shadow-[0_0_25px_rgba(139,92,246,.14)] backdrop-blur-xl">
                    <Icon size={18} />
                  </div>

                  <div>
                    <p className="text-[16px] font-semibold text-white">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/55">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* QUOTE */}
        <div className="pointer-events-none absolute bottom-8 right-[19%] z-20 max-w-[220px]">
          <p className="font-serif text-[38px] italic leading-[0.95] text-fuchsia-200/90 drop-shadow-[0_0_25px_rgba(217,70,239,.30)]">
            Music
            <br />
            Changes
            <br />
            Lives.
          </p>
        </div>

      </div>

      {/* POPULAR SONGS */}
      <div className="relative z-20 border-t border-white/[0.07] bg-black/20 px-8 pb-6 pt-5 backdrop-blur-sm sm:px-10 lg:px-12">

        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-fuchsia-300/80">
              Releases
            </p>

            <h2 className="mt-1 text-[28px] font-bold tracking-[-0.03em] text-white">
              Popular Songs
              <span className="ml-3 text-white/35">›</span>
            </h2>
          </div>

          <button
            type="button"
            className="text-sm font-medium text-white/70 transition hover:text-white"
          >
            See All
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {popularSongs.map((song, index) => (
            <button
              key={song!.id}
              type="button"
              onClick={() => playSong(song!)}
              className="group flex h-[82px] items-center gap-4 rounded-2xl border border-white/[0.10] bg-[#090a14]/80 px-4 text-left transition hover:border-violet-400/30 hover:bg-violet-500/[0.06]"
            >
              <span className="w-6 text-sm text-fuchsia-300">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={song!.image}
                  alt={song!.title}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {song!.title}
                </p>
                <p className="mt-1 text-xs text-white/50">
                  Moon Gupta
                </p>
              </div>

              <span className="text-xs text-white/50">
                {song!.duration || "5:59"}
              </span>

              <MoreHorizontal
                size={18}
                className="text-white/40"
              />
            </button>
          ))}
        </div>

      </div>

    </section>
  );
}
