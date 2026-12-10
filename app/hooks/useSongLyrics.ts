"use client";

import { useEffect, useState } from "react";
import type { LyricLine } from "@/app/types/lyrics";

interface LyricsApiResponse {
  success: boolean;
  available: boolean;
  data: {
    lines: LyricLine[];
  } | null;
}

interface LyricsState {
  songId: string | undefined;
  lines: LyricLine[];
}

export function useSongLyrics(
  songId: string | undefined,
  fallbackLines: LyricLine[] = []
): LyricLine[] {
  const [state, setState] = useState<LyricsState>(() => ({
    songId,
    lines: fallbackLines,
  }));

  useEffect(() => {
    if (!songId) return;

    const activeSongId = songId;
    let active = true;
    const controller = new AbortController();

    async function loadLyrics() {
      try {
        const response = await fetch(
          `/api/lyrics?songId=${encodeURIComponent(activeSongId)}`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) return;

        const result =
          (await response.json()) as LyricsApiResponse;

        if (!active || !result.success) return;

        setState({
          songId: activeSongId,
          lines:
            result.available && result.data
              ? result.data.lines
              : fallbackLines,
        });
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Unable to load song lyrics:", error);
        }
      }
    }

    void loadLyrics();

    return () => {
      active = false;
      controller.abort();
    };
  }, [songId]);

  if (!songId) return [];

  return state.songId === songId ? state.lines : fallbackLines;
}
