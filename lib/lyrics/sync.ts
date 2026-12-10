import type { LyricLine } from "@/app/types/lyrics";

/**
 * Returns the index of the lyric line currently active.
 * Returns -1 before the first timed line or when lyrics are untimed.
 */
export function getActiveLyricIndex(
  lines: readonly LyricLine[],
  currentTime: number
): number {
  if (!Number.isFinite(currentTime) || currentTime < 0) return -1;

  let activeIndex = -1;

  for (let index = 0; index < lines.length; index += 1) {
    const time = lines[index].time;

    if (typeof time !== "number" || !Number.isFinite(time)) continue;

    if (time > currentTime) break;

    activeIndex = index;
  }

  return activeIndex;
}

export function hasTimedLyrics(lines: readonly LyricLine[]): boolean {
  return lines.some(
    (line) => typeof line.time === "number" && Number.isFinite(line.time)
  );
}

export function validateLyricTimestamps(
  lines: readonly LyricLine[]
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  let previousTime = -1;

  lines.forEach((line, index) => {
    if (typeof line.time !== "number" || !Number.isFinite(line.time)) {
      errors.push(`Line ${index + 1}: missing or invalid timestamp.`);
      return;
    }

    if (line.time < 0) {
      errors.push(`Line ${index + 1}: timestamp cannot be negative.`);
    }

    if (line.time < previousTime) {
      errors.push(`Line ${index + 1}: timestamp is out of sequence.`);
    }

    previousTime = line.time;
  });

  return { valid: errors.length === 0, errors };
}
