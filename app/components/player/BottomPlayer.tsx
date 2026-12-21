"use client";

import { usePlayer } from "@/app/context/AudioProvider";
import ExpandedPlayer from "./ExpandedPlayer";
import UniversalPlayerDeck from "./UniversalPlayerDeck";

export default function BottomPlayer() {
  const {
    currentSong, expanded, toggleExpanded, isPlaying, togglePlay,
    nextSong, previousSong, currentTime, duration, seek,
  } = usePlayer();

  if (!currentSong) return null;

  return (
    <>
      {!expanded && <UniversalPlayerDeck onExpand={toggleExpanded} />}
      <ExpandedPlayer
        open={expanded}
        song={currentSong}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        nextSong={nextSong}
        previousSong={previousSong}
        currentTime={currentTime}
        duration={duration}
        onSeek={seek}
        onClose={toggleExpanded}
      />
    </>
  );
}
