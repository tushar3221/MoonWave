export type SonicMode =
  | "pure"
  | "spatial360"
  | "hyperbass"
  | "ethereal"
  | "nightdrive";

export type BecalveExperienceId =
  | "original"
  | "spatial-8d"
  | "instrumental"
  | "live"
  | "remix"
  | "vocal"
  | "atmospheric"
  | "moonwave-signature";

export type BecalvePlaybackId = BecalveExperienceId | "master";

export interface EqBands {
  bass: number;
  mid: number;
  air: number;
}

export interface SonicPreset {
  id: SonicMode;
  label: string;
  shortLabel: string;
  tagline: string;
  eq: EqBands;
  spatialOrbit: boolean;
  orbitSpeed: number;
  orbitDepth: number;
  accent: string;
}

export interface BecalveExperience {
  id: BecalveExperienceId;
  number: number;
  label: string;
  shortLabel: string;
  tagline: string;
  focus: string;
  accent: string;
  glow: string;
  eq: EqBands;
  rate: number;
  spatialOrbit: boolean;
  orbitSpeed: number;
  orbitDepth: number;
}

export const SONIC_PRESETS: Record<SonicMode, SonicPreset> = {
  pure: {
    id: "pure",
    label: "Pure Studio",
    shortLabel: "PURE",
    tagline: "Flat reference mastering curve",
    eq: { bass: 0, mid: 0, air: 0 },
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
    accent: "#a855f7",
  },
  spatial360: {
    id: "spatial360",
    label: "Spatial 360°",
    shortLabel: "360°",
    tagline: "Orbital binaural soundstage drift",
    eq: { bass: 2, mid: 0.5, air: 3 },
    spatialOrbit: true,
    orbitSpeed: 0.55,
    orbitDepth: 0.62,
    accent: "#22d3ee",
  },
  hyperbass: {
    id: "hyperbass",
    label: "Hyper Sub",
    shortLabel: "SUB+",
    tagline: "Deep sub-harmonic impact & punch",
    eq: { bass: 6, mid: -1, air: 2 },
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
    accent: "#ec4899",
  },
  ethereal: {
    id: "ethereal",
    label: "Ethereal Halo",
    shortLabel: "HALO",
    tagline: "Crystalline air & gentle drift",
    eq: { bass: 1, mid: 2, air: 5.5 },
    spatialOrbit: true,
    orbitSpeed: 0.32,
    orbitDepth: 0.35,
    accent: "#c084fc",
  },
  nightdrive: {
    id: "nightdrive",
    label: "2060 Night Drive",
    shortLabel: "2060",
    tagline: "Cybernetic warmth & wide horizon",
    eq: { bass: 4, mid: -0.5, air: 4 },
    spatialOrbit: true,
    orbitSpeed: 0.24,
    orbitDepth: 0.24,
    accent: "#38bdf8",
  },
};

export const SONIC_MODE_ORDER: SonicMode[] = [
  "pure",
  "spatial360",
  "hyperbass",
  "ethereal",
  "nightdrive",
];

export type BecalvePlaybackExperience = Omit<BecalveExperience, "id"> & {
  id: BecalvePlaybackId;
};

export const BECALIVE_MASTER_EXPERIENCE: BecalvePlaybackExperience = {
  id: "master",
  number: 0,
  label: "Original Master",
  shortLabel: "Original",
  tagline: "The original BECALIVE recording.",
  focus: "Original Master",
  accent: "#e6c38a",
    glow: "rgba(230, 195, 138, 0.55)",
  eq: { bass: 0, mid: 0, air: 0 },
  rate: 1,
  spatialOrbit: false,
  orbitSpeed: 0,
  orbitDepth: 0,
};

export const BECALIVE_EXPERIENCES: BecalveExperience[] = [
  {
    id: "spatial-8d",
    number: 1,
    label: "8D Audio",
    shortLabel: "8D",
    tagline: "An immersive spatial journey around the listener.",
    focus: "Immersive Spatial Sound",
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
  {
    id: "instrumental",
    number: 2,
    label: "Instrumental",
    shortLabel: "Instrumental",
    tagline: "Experience the complete musical arrangement without vocals.",
    focus: "Pure Instrumental",
    accent: "#34d399",
    glow: "rgba(52, 211, 153, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
  {
    id: "vocal",
    number: 3,
    label: "Vocal Boost",
    shortLabel: "Vocal",
    tagline: "Bring the vocal performance into focus.",
    focus: "Vocal Clarity",
    accent: "#fb7185",
    glow: "rgba(251, 113, 133, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
  {
    id: "atmospheric",
    number: 4,
    label: "Atmosphere",
    shortLabel: "Atmosphere",
    tagline: "Explore the atmosphere and expressive effects.",
    focus: "FX Boost",
    accent: "#fb923c",
    glow: "rgba(251, 146, 60, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
  {
    id: "remix",
    number: 5,
    label: "Slowed + Reverb",
    shortLabel: "Slowed",
    tagline: "A slower, spacious and reverberant experience.",
    focus: "Slow Motion & Reverb",
    accent: "#6366f1",
    glow: "rgba(99, 102, 241, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
  {
    id: "live",
    number: 6,
    label: "Piano-Led Instrumental",
    shortLabel: "Piano",
    tagline: "BECALIVE reimagined through a piano-led instrumental arrangement.",
    focus: "Piano-Led Arrangement",
    accent: "#e8c98e",
    glow: "rgba(232, 201, 142, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
  {
    id: "moonwave-signature",
    number: 7,
    label: "BECALIVE Signature",
    shortLabel: "Signature",
    tagline: "An approximately eight-minute human-nature journey, opening with a beautiful melodic instrumental introduction and unfolding in a calm, smooth atmosphere.",
    focus: "Human Nature · Signature Journey",
    accent: "#f4ce83",
    glow: "rgba(244, 206, 131, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
  {
    id: "original",
    number: 8,
    label: "8D Instrumental",
    shortLabel: "8D Instrumental",
    tagline: "The instrumental experience in immersive spatial sound.",
    focus: "Spatial Instrumental",
    accent: "#7dd3fc",
    glow: "rgba(125, 211, 252, 0.55)",
    eq: { bass: 0, mid: 0, air: 0 },
    rate: 1,
    spatialOrbit: false,
    orbitSpeed: 0,
    orbitDepth: 0,
  },
];

export const PLAYBACK_RATES = [0.85, 1, 1.15] as const;
