import type { BecalveExperienceId, BecalvePlaybackId } from "./sonicEngine";

export type AudioAssetStatus = "placeholder" | "ready";

export interface BecaliveAudioExperience {
  id: BecalveExperienceId;
  number: number;
  label: string;
  shortLabel: string;
  tagline: string;
  focus: string;
  assetPath: string;
  fallbackPath: string;
  status: AudioAssetStatus;
}

const BECALIVE_REFERENCE = "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-Original.mp3";

export const BECALIVE_AUDIO_EXPERIENCES: BecaliveAudioExperience[] = [
  {
    id: "spatial-8d",
    number: 1,
    label: "8D Audio",
    shortLabel: "8D",
    tagline: "An immersive journey moving around the listener.",
    focus: "Immersive Spatial Sound",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-Spatial-8D.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
  {
    id: "instrumental",
    number: 2,
    label: "Instrumental",
    shortLabel: "Instrumental",
    tagline: "Experience the musical arrangement without vocals.",
    focus: "Pure Instrumental",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-Instrumental.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
  {
    id: "vocal",
    number: 3,
    label: "Vocal Boost",
    shortLabel: "Vocal",
    tagline: "Bring the vocal performance into focus.",
    focus: "Vocal Clarity",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-Vocal.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
  {
    id: "atmospheric",
    number: 4,
    label: "Atmosphere",
    shortLabel: "Atmosphere",
    tagline: "Explore the atmosphere and expressive effects.",
    focus: "FX Boost",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-Atmospheric.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
  {
    id: "remix",
    number: 5,
    label: "Slowed + Reverb",
    shortLabel: "Slowed",
    tagline: "A slower, spacious and reverberant experience.",
    focus: "Slow Motion & Reverb",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-Slowed%3AReverb.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
  {
    id: "live",
    number: 6,
    label: "Piano-Led Instrumental",
    shortLabel: "Piano",
    tagline: "BECALIVE reimagined through a piano-led instrumental arrangement.",
    focus: "Piano-Led Arrangement",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-Live.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
  {
    id: "moonwave-signature",
    number: 7,
    label: "BECALIVE Signature",
    shortLabel: "Signature",
    tagline: "Experience BECALIVE in its definitive studio master.",
    focus: "Human Nature · Signature Journey",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/BECALIVE-MoonWave-Signature.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
  {
    id: "original",
    number: 8,
    label: "8D Instrumental",
    shortLabel: "8D Instrumental",
    tagline: "The instrumental experience in immersive spatial sound.",
    focus: "Spatial Instrumental",
    assetPath: "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive-final-20261226/8d-istrumentl.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "ready",
  },
];

export function getBecaliveAudioExperience(id: BecalveExperienceId) {
  return (
    BECALIVE_AUDIO_EXPERIENCES.find((experience) => experience.id === id) ??
    BECALIVE_AUDIO_EXPERIENCES[6]
  );
}

// The original master is not experience #8 (historically called "original").
export function getBecaliveAudioSource(id: BecalvePlaybackId): string {
  if (id === "master") return BECALIVE_REFERENCE;
  const experience = getBecaliveAudioExperience(id);

  return experience.status === "ready"
    ? experience.assetPath
    : experience.fallbackPath;
}

// Expected durations in seconds; the media element supplies the authoritative duration.
export const BECALIVE_DURATIONS: Record<BecalvePlaybackId, number> = {
  "master": 366.316,
  "spatial-8d": 368.916,
  "instrumental": 366.316,
  "vocal": 366.316,
  "atmospheric": 366.316,
  "remix": 413.496,
  "live": 370.193,
  "moonwave-signature": 465.121,
  "original": 368.916,
};

// Only reuse the master lyric timeline for editions with matching timing.
export function getBecaliveLyricsNotice(id: BecalvePlaybackId): string | null {
  if (id === "instrumental" || id === "live" || id === "original") {
    return "Instrumental experience · No vocals";
  }
  if (id === "remix" || id === "moonwave-signature") {
    return "Synchronized lyrics are not available for this version yet.";
  }
  return null;
}
