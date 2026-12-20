import { BECALIVE_AUDIO_EXPERIENCES } from "./becaliveAudioExperiences";

const COVER = "/covers/becalive-official.png";

const VISUALS: Record<string, {
  accent: string;
  filter: string;
  description: string;
}> = {
  master: {
    accent: "#e6c38a",
    filter: "none",
    description: "The Original Creation",
  },
  "spatial-8d": {
    accent: "#a78bfa",
    filter: "hue-rotate(265deg)",
    description: "Beyond Spatial Boundaries",
  },
  instrumental: {
    accent: "#34d399",
    filter: "hue-rotate(145deg)",
    description: "Music Without Words",
  },
  vocal: {
    accent: "#fb7185",
    filter: "hue-rotate(335deg)",
    description: "The Human Voice",
  },
  atmospheric: {
    accent: "#fb923c",
    filter: "hue-rotate(30deg)",
    description: "Beyond the Atmosphere",
  },
  remix: {
    accent: "#6366f1",
    filter: "hue-rotate(235deg) brightness(0.85)",
    description: "Beyond the Speed of Sound",
  },
  live: {
    accent: "#e8c98e",
    filter: "hue-rotate(45deg) saturate(0.65)",
    description: "The Soul of Melody",
  },
  "moonwave-signature": {
    accent: "#f4ce83",
    filter: "hue-rotate(45deg) contrast(1.2) brightness(0.85)",
    description: "The Ultimate Human Journey",
  },
  original: {
    accent: "#7dd3fc",
    filter: "hue-rotate(195deg)",
    description: "Instrumental Without Boundaries",
  },
};

export function getBecalivePlayerIdentity(id: string) {
  const edition = BECALIVE_AUDIO_EXPERIENCES.find(
    (item) => item.id === id
  );

  const visual = VISUALS[id] ?? VISUALS.master;

  return {
    label: edition?.label ?? "Original Master",
    shortLabel: edition?.shortLabel ?? "Master",
    image: COVER,
    ...visual,
  };
}
