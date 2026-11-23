import { songs } from "../app/data/songs";
import { albums } from "../app/data/albums";
import { artists } from "../app/data/artists";

function duplicates(values: string[]) {
  const seen = new Set<string>();
  const repeated = new Set<string>();

  for (const value of values) {
    if (seen.has(value)) repeated.add(value);
    seen.add(value);
  }

  return [...repeated];
}

const songIds = new Set(songs.map((song) => song.id));
const albumIds = new Set(albums.map((album) => album.id));
const artistIds = new Set(artists.map((artist) => artist.id));

const albumMissingSongs = albums.flatMap((album) =>
  album.songs
    .filter((songId) => !songIds.has(songId))
    .map((songId) => `${album.id} -> ${songId}`)
);

const artistMissingSongs = artists.flatMap((artist) =>
  artist.songs
    .filter((songId) => !songIds.has(songId))
    .map((songId) => `${artist.id} -> ${songId}`)
);

const artistMissingAlbums = artists.flatMap((artist) =>
  artist.albums
    .filter((albumId) => !albumIds.has(albumId))
    .map((albumId) => `${artist.id} -> ${albumId}`)
);

const report = {
  totals: {
    songs: songs.length,
    albums: albums.length,
    artists: artists.length,
  },
  duplicateIds: {
    songs: duplicates(songs.map((item) => item.id)),
    albums: duplicates(albums.map((item) => item.id)),
    artists: duplicates(artists.map((item) => item.id)),
  },
  missingReferences: {
    albumSongs: albumMissingSongs,
    artistSongs: artistMissingSongs,
    artistAlbums: artistMissingAlbums,
  },
};

console.log("\n===== MOONWAVE CATALOGUE AUDIT =====");
console.log(JSON.stringify(report, null, 2));
