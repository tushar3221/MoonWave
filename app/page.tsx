"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Hero from "./components/hero/Hero";

import QuickPicks from "./components/sections/QuickPicks";
import ListenAgain from "./components/sections/ListenAgain";
import NewReleases from "./components/sections/NewReleases";
import DailyMix from "./components/sections/DailyMix";

import BottomPlayer from "./components/player/BottomPlayer";

import SearchModal from "./components/search/SearchModal";
import CommandPalette from "./components/command/CommandPalette";

import { usePlayer } from "./context/AudioProvider";

export default function Home() {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    playSong,
    nextSong,
    previousSong,
  } = usePlayer();

  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;

      // Don't trigger shortcuts while typing
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      // Command palette: Cmd/Ctrl + K
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setCommandOpen(true);
        return;
      }

      // Escape
      if (event.key === "Escape") {
        setCommandOpen(false);
        return;
      }

      // Player keyboard controls
      switch (event.code) {
        case "Space":
          event.preventDefault();
          togglePlay();
          break;

        case "ArrowRight":
          nextSong();
          break;

        case "ArrowLeft":
          previousSong();
          break;

        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [togglePlay, nextSong, previousSong]);

  return (
    <main className="app-shell mw-page-shell">
      <div className="flex h-full min-h-0 w-full">
        {/* SIDEBAR */}
        <div className="hidden w-[306px] shrink-0 lg:block">
          <Sidebar />
        </div>

        {/* CONTENT */}
        <div
  id="moonwave-main-scroll"
          className="mw-page-scroll"
        >

          {/* Main animated content */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.45,
              ease: "easeOut",
            }}
            className="relative z-10 w-full"
          >
            {/* HEADER */}
            <Header />

            {/* HOME CONTENT */}
            <div
              className="
                home-content
                w-full
                space-y-5
                px-3
                pt-2
                pb-[150px]
                sm:px-4
                lg:px-4
                xl:px-4
              "
            >
              {/* HERO */}
              <div className="mw-home-hero"><Hero /></div>

              {/* MOOD CHIPS */}

              {/* PREMIUM ROUTE HUB */}

      {/* MOONWAVE NAVIGATION */}

      {/* QUICK PICKS */}
              {/* EXPLORE YOUR SOUND */}
              <div className="mw-home-explore"><DailyMix /></div>

              {/* QUICK PICKS */}
              <div className="mw-home-quick"><QuickPicks onSelectSong={playSong} /></div>

              {/* LISTEN AGAIN */}
              <div className="mw-home-listen"><ListenAgain onSelectSong={playSong} /></div>

              {/* NEW RELEASES */}
              <div className="mw-home-releases"><NewReleases onSelectSong={playSong} /></div>



            </div>
          </motion.div>
        </div>
      </div>

      {/* FIXED PLAYER */}
      <BottomPlayer />

      {/* SEARCH */}
      <SearchModal />

      {/* COMMAND PALETTE */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </main>
  );
}
