export type BecaliveFormId =
  | "signature"
  | "original"
  | "spatial-8d"
  | "live"
  | "instrumental"
  | "vocal"
  | "remix"
  | "atmospheric";

export interface BecaliveForm {
  id: BecaliveFormId;
  name: string;
  shortName: string;
  badge: string;
  description: string;
  sonicProfile: string;
  accent: string;
  secondaryAccent: string;
  playbackRate: number;
  matchKeywords: string[];
}

export const BECALIVE_FORMS: BecaliveForm[] = [
  {
    id: "signature",
    name: "BECALIVE — MoonWave Signature",
    shortName: "Signature",
    badge: "Flagship Edition",
    description:
      "The complete MoonWave experience blending violet depth, electric cyan clarity, and spatial warmth.",
    sonicProfile: "Balanced Wide Stage · Harmonic Presence",
    accent: "#8B5CF6",
    secondaryAccent: "#06B6D4",
    playbackRate: 1.0,
    matchKeywords: ["becalive"],
  },
  {
    id: "original",
    name: "BECALIVE — Original Master",
    shortName: "Original",
    badge: "Studio Master",
    description:
      "Pure studio release energy with full dynamic punch and unmistakable signature melodies.",
    sonicProfile: "Full Dynamic Range · Studio Master",
    accent: "#A78BFA",
    secondaryAccent: "#8B5CF6",
    playbackRate: 1.0,
    matchKeywords: ["becalive"],
  },
  {
    id: "spatial-8d",
    name: "BECALIVE — Spatial 8D Orbit",
    shortName: "Spatial 8D",
    badge: "360° Spatial",
    description:
      "Orbital movement around the listener with wide stereo depth designed for headphones.",
    sonicProfile: "360° Orbital Pan · High-Air Width",
    accent: "#22D3EE",
    secondaryAccent: "#8B5CF6",
    playbackRate: 1.0,
    matchKeywords: ["becalive"],
  },
  {
    id: "live",
    name: "BECALIVE — Live World Stage",
    shortName: "Live Stage",
    badge: "Live Arena",
    description:
      "Captured for the global stage with expansive room bloom, crowd rush, and raw live momentum.",
    sonicProfile: "Stage Bloom · High-Energy Dynamics",
    accent: "#C084FC",
    secondaryAccent: "#06B6D4",
    playbackRate: 1.02,
    matchKeywords: ["becalive (live)", "live", "becalive"],
  },
  {
    id: "instrumental",
    name: "BECALIVE — Instrumental Architecture",
    shortName: "Instrumental",
    badge: "Pure Sound",
    description:
      "Every synth layer, pulse, and rhythmic detail isolated for pure sonic immersion.",
    sonicProfile: "Low-End Foundation · Synth Focus",
    accent: "#818CF8",
    secondaryAccent: "#22D3EE",
    playbackRate: 1.0,
    matchKeywords: ["becalive"],
  },
  {
    id: "vocal",
    name: "BECALIVE — Vocal Spotlight",
    shortName: "Vocal",
    badge: "Vocal Clarity",
    description:
      "Front-and-center vocal expression highlighting emotion, phrasing, and melodic weight.",
    sonicProfile: "Presence Boost · Intimate Midrange",
    accent: "#06B6D4",
    secondaryAccent: "#A78BFA",
    playbackRate: 1.0,
    matchKeywords: ["becalive"],
  },
  {
    id: "remix",
    name: "BECALIVE — Future Remix",
    shortName: "Remix",
    badge: "High Drive",
    description:
      "Elevated tempo and sub-driven momentum built for peak energy and late-night movement.",
    sonicProfile: "Sub Drive · Accelerated Tempo",
    accent: "#38BDF8",
    secondaryAccent: "#8B5CF6",
    playbackRate: 1.05,
    matchKeywords: ["becalive"],
  },
  {
    id: "atmospheric",
    name: "BECALIVE — Cosmic Atmospheric",
    shortName: "Atmospheric",
    badge: "Deep Orbit",
    description:
      "Slowed, spacious, and dreamlike—drifting through deep violet pads and weightless calm.",
    sonicProfile: "Deep Space Drift · Warm Low-Pass",
    accent: "#8B5CF6",
    secondaryAccent: "#67E8F9",
    playbackRate: 0.94,
    matchKeywords: ["becalive"],
  },
];
