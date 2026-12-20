import type { Artist } from "../types/artist";

export const artists: Artist[] = [
  {
    id: "moon-gupta",
    name: "Moon Gupta",
    image: "/covers/becalive-official.png",
    cover: "/images/moonwave-cosmic-background.png",
    verified: true,
    biography:
      "Moon Gupta is an independent music producer, songwriter, and creator of MoonWave—crafting BECALIVE as a multi-dimensional sonic universe.",
    genres: ["Cinematic Electronic Pop", "Spatial Audio", "Ambient"],
    followers: "2.4M",
    monthlyListeners: "18.7M",
    albums: ["becalive"],
    songs: ["becalive"],
    socials: {
      instagram: "https://instagram.com/moongupta",
      youtube: "https://youtube.com/@moongupta",
    },
    theme: {
      primary: "#7c3aed",
      secondary: "#2563eb",
      accent: "#ffffff",
    },
  },
];
