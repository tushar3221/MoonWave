"use client";

import { useMoonWaveNavigation } from "@/app/context/NavigationContext";
import { usePlayer } from "@/app/context/AudioProvider";

const ROUTE_ENV_IMAGES: Record<string, string> = {
  "/": "/images/moonwave-cosmic-background.png",
  "/explore": "/hero/earth-world-journey.jpg",
  "/becalive": "/moonwave/assets/hero.png",
  "/now-playing": "/now-playing/moonwave-cosmic-stage-v1.png",
  "/album": "/hero/moonwave-world-journey.png",
  "/artist": "/artist/moonwave-artist-hero-v3.png",
  "/playlists": "/playlists/moonwave-playlists-hero-v1.png",
  "/library": "/hero/world-night-city.jpg",
};

export default function LivingEnvironment() {
  const { current } = useMoonWaveNavigation();
  const { isPlaying } = usePlayer();

  const viewRoutes: Record<string, string> = {
    home: "/",
    explore: "/explore",
    becalive: "/becalive",
    "now-playing": "/now-playing",
    album: "/album",
    artist: "/artist",
    playlists: "/playlists",
    "playlist-detail": "/playlists",
    library: "/library",
  };

  const matchedKey = viewRoutes[current.view] || "/";

  const envImage = ROUTE_ENV_IMAGES[matchedKey];

  return (
    <div
      aria-hidden="true"
      data-playing={isPlaying ? "true" : "false"}
      className="mw-living-env pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="mw-living-env__layer absolute -inset-6 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
        style={{
          backgroundImage: `url('${envImage}'), url('/images/moonwave-cosmic-background.png')`,
          opacity: isPlaying ? 0.34 : 0.24,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(139, 92, 246, 0.14), rgba(6, 182, 212, 0.08) 45%, rgba(5, 4, 14, 0.88) 100%)",
        }}
      />
    </div>
  );
}
