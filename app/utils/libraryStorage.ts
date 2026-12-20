const KEY = "moonwave-library";
const DOWNLOADS_KEY = "moonwave-downloads";

function readStringList(storageKey: string): string[] {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(storageKey);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function writeStringList(storageKey: string, ids: string[]) {
  if (typeof window === "undefined") return;

  localStorage.setItem(storageKey, JSON.stringify(ids));
}

export function loadLibrary(): string[] {
  return readStringList(KEY);
}

export function saveLibrary(ids: string[]) {
  writeStringList(KEY, ids);
}

export function loadDownloads(): string[] {
  return readStringList(DOWNLOADS_KEY);
}

export function saveDownloads(ids: string[]) {
  writeStringList(DOWNLOADS_KEY, ids);
}


const EXPERIENCES_KEY = "moonwave-favorite-experiences";

export function loadFavoriteExperiences(): string[] {
  return readStringList(EXPERIENCES_KEY);
}

export function saveFavoriteExperiences(ids: string[]) {
  writeStringList(EXPERIENCES_KEY, ids);
}
