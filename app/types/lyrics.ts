export interface LyricLine {
  time?: number;
  text: string;
  bar?: number | null;
  barEnd?: number;
  beat?: string | number;
  section?: string;
  note?: string;
  timingStatus?:
    | "beat-position-confirmed"
    | "bar-estimate"
    | "manual-position-required";
  order?: number;
  words?: {
    text: string;
    start: number;
    end: number;
  }[];
}

export type LyricsSyncType = "word" | "line" | "none";

export type LyricsStatus = "draft" | "published" | "unavailable";

export interface Lyrics {
  id: string;
  songId: string;
  audioExperienceId?: string | null;
  audioUrl?: string;
  language: string;
  status: LyricsStatus;
  syncType: LyricsSyncType;
  source?: {
    type: "original" | "licensed" | "user-provided";
    attribution?: string;
    reference?: string;
  };
  lines: LyricLine[];
  createdAt: string;
  updatedAt: string;
}
