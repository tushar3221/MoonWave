import type { Song } from "../types/song";
import { lyrics as becaliveLyrics } from "../components/player/lyrics/lyrics";

export const songs: Song[] = [
  {
    id: "becalive",
    title: "BECALIVE",
    artist: "Moon",
    album: "BECALIVE",
    image: "/covers/becalive-official.png",
    audio: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-20261222-master/BECALIVE-lbS8pDml5Xpsh6fCFav9hCKjeiOH7p.wav",
    duration: 366.316,
    durationLabel: "6:06",
    year: 2026,
    genre: "Cinematic Electronic Pop",
    streams: "0",
    plays: 0,
    explicit: false,
    featured: true,
    liked: false,
    downloaded: false,
    lyrics: becaliveLyrics,
    theme: {
      primary: "#7C3AED",
      secondary: "#2563EB",
      accent: "#FFFFFF",
      mood: "rebirth",
      energy: "high",
      atmosphere: "cinematic hope",
      visualStyle: "dream",
    },
  },
];
