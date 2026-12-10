import type { Playlist } from "../types/playlist";

const STORAGE_KEY = "moonwave-playlists";
const LEGACY_STORAGE_KEY = "music2030-playlists";

export function loadPlaylists(): Playlist[] {
  if (typeof window === "undefined") return [];

  try {
    let data = localStorage.getItem(STORAGE_KEY);

    if (data === null) {
      const legacyData = localStorage.getItem(LEGACY_STORAGE_KEY);

      if (legacyData !== null) {
        data = legacyData;
        localStorage.setItem(STORAGE_KEY, legacyData);
      }
    }

    if (!data) return [];

    const parsed: unknown = JSON.parse(data);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is Playlist =>
        typeof item === "object" &&
        item !== null &&
        typeof item.id === "string" &&
        Array.isArray(item.songs)
    );
  } catch (error) {
    console.error("MoonWave: Could not load saved playlists.", error);
    return [];
  }
}

export function savePlaylists(playlists: Playlist[]) {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
  } catch (error) {
    console.error("MoonWave: Could not save playlists.", error);
  }
}
