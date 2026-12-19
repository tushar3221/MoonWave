import type { BecalveExperienceId } from "./sonicEngine";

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

const BECALIVE_REFERENCE = "https://awytogj1pcbskjfx.public.blob.vercel-storage.com/becalive.mp3";

export const BECALIVE_AUDIO_EXPERIENCES: BecaliveAudioExperience[] = [
  {
    id: "spatial-8d",
    number: 1,
    label: "8D Audio",
    shortLabel: "8D",
    tagline: "An immersive journey moving around the listener.",
    focus: "Immersive Spatial Sound",
    assetPath: "/songs/becalive-8d.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
  {
    id: "instrumental",
    number: 2,
    label: "Instrumental",
    shortLabel: "Instrumental",
    tagline: "Experience the musical arrangement without vocals.",
    focus: "Pure Instrumental",
    assetPath: "/songs/becalive-instrumental.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
  {
    id: "vocal",
    number: 3,
    label: "Vocal Boost",
    shortLabel: "Vocal",
    tagline: "Bring the vocal performance into focus.",
    focus: "Vocal Clarity",
    assetPath: "/songs/becalive-vocal-boost.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
  {
    id: "atmospheric",
    number: 4,
    label: "Atmosphere",
    shortLabel: "Atmosphere",
    tagline: "Explore the atmosphere and expressive effects.",
    focus: "FX Boost",
    assetPath: "/songs/becalive-atmosphere-fx.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
  {
    id: "remix",
    number: 5,
    label: "Slowed + Reverb",
    shortLabel: "Slowed",
    tagline: "A slower, spacious and reverberant experience.",
    focus: "Slow Motion & Reverb",
    assetPath: "/songs/becalive-slowed-reverb.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
  {
    id: "live",
    number: 6,
    label: "Acoustic Piano Cover",
    shortLabel: "Piano",
    tagline: "BECALIVE reimagined through an acoustic piano arrangement.",
    focus: "Acoustic Piano",
    assetPath: "/songs/becalive-acoustic-piano.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
  {
    id: "moonwave-signature",
    number: 7,
    label: "BECALIVE Signature",
    shortLabel: "Signature",
    tagline: "An approximately eight-minute human-nature journey, beginning with a beautiful melodic instrumental introduction and unfolding through a calm, smooth musical atmosphere.",
    focus: "Human Nature · Signature Journey",
    assetPath: "/songs/becalive-signature.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
  {
    id: "original",
    number: 8,
    label: "8D Instrumental",
    shortLabel: "8D Instrumental",
    tagline: "The instrumental experience in immersive spatial sound.",
    focus: "Spatial Instrumental",
    assetPath: "/songs/becalive-8d-instrumental.mp3",
    fallbackPath: BECALIVE_REFERENCE,
    status: "placeholder",
  },
];

export function getBecaliveAudioExperience(id: BecalveExperienceId) {
  return (
    BECALIVE_AUDIO_EXPERIENCES.find((experience) => experience.id === id) ??
    BECALIVE_AUDIO_EXPERIENCES[6]
  );
}

export function getBecaliveAudioSource(id: BecalveExperienceId): string {
  const experience = getBecaliveAudioExperience(id);

  return experience.status === "ready"
    ? experience.assetPath
    : experience.fallbackPath;
}
