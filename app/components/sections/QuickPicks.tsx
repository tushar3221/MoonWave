"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { songs } from "@/app/data/songs";
import type { Song } from "@/app/types/song";
import QuickPickCard from "@/app/components/cards/QuickPickCard";
import { usePlayer } from "@/app/context/AudioProvider";

interface Props {
  onSelectSong: (song: Song) => void;
}

const cards = [
  {
    title: "Today's Mix",
    subtitle: "Your daily soundscape",
    image: "/images/quick-picks/todays-mix.jpg",
  },
  {
    title: "Focus Flow",
    subtitle: "Deep work, deeper sound",
    image: "/images/quick-picks/focus-flow.jpg",
  },
  {
    title: "Late Night",
    subtitle: "Music for quieter hours",
    image: "/images/quick-picks/late-night.jpg",
  },
  {
    title: "Feel Good",
    subtitle: "Lift your energy",
    image: "/images/quick-picks/feel-good.jpg",
  },
  {
    title: "Indie Rise",
    subtitle: "Fresh. Bold. Different.",
    image: "/images/quick-picks/indie-rise.jpg",
  },
  {
    title: "Chill Vibes",
    subtitle: "Slow it down",
    image: "/images/quick-picks/chill-vibes.jpg",
  },
  {
    title: "Workout",
    subtitle: "High energy only",
    image: "/images/quick-picks/workout.jpg",
  },
  {
    title: "Discover Weekly",
    subtitle: "New music. Every week.",
    image: "/images/quick-picks/discover-weekly.jpg",
  },
];

export default function QuickPicks({ onSelectSong }: Props) {
  const { addToQueue, playNext } = usePlayer();

  if (!songs.length) return null;

  return (
    <section className="relative w-full space-y-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-[22px]">
            Quick picks for you
          </h2>
          <ChevronRight size={21} className="text-white/55" />
        </div>
        <span className="hidden text-[10px] font-bold uppercase tracking-[.22em] text-white/30 sm:block">
          Made for your world
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto px-0.5 pb-2 scrollbar-none">
        {cards.map((card, index) => {
          const song = songs[index % songs.length];
          const visualSong = {
            ...song,
            image: card.image,
          };

          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.035 }}
              whileHover={{ y: -4 }}
              className="w-[154px] shrink-0"
            >
              <QuickPickCard
                song={visualSong}
                title={card.title}
                subtitle={card.subtitle}
                onClick={() => onSelectSong(song)}
                onAddToQueue={() => addToQueue(song)}
                onPlayNext={() => playNext(song)}
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
