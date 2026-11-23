import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const [
    { default: clientPromise },
    { songs },
    { albums },
    { artists },
    { playlists },
  ] = await Promise.all([
    import("../lib/mongodb"),
    import("../app/data/songs"),
    import("../app/data/albums"),
    import("../app/data/artists"),
    import("../app/data/playlists"),
  ]);

  const client = await clientPromise;

  try {
    const db = client.db("moonDB");
    const now = new Date();

    const artistForName = (name: string) =>
      artists.find((artist) => artist.name === name);

    const albumForTitle = (title: string) =>
      albums.find((album) => album.title === title);

    let insertedSongs = 0;
    let insertedAlbums = 0;
    let insertedArtists = 0;
    let insertedPlaylists = 0;

    for (const song of songs) {
      const { liked, downloaded, ...catalogueSong } = song;

      const artist = artistForName(song.artist);
      const album = albumForTitle(song.album);

      const result = await db.collection("songs").updateOne(
        { id: song.id },
        {
          $setOnInsert: {
            ...catalogueSong,
            ...(artist ? { artistId: artist.id } : {}),
            ...(album ? { albumId: album.id } : {}),
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true }
      );

      insertedSongs += result.upsertedCount;
    }

    for (const album of albums) {
      const artist = artistForName(album.artist);

      const result = await db.collection("albums").updateOne(
        { id: album.id },
        {
          $setOnInsert: {
            ...album,
            ...(artist ? { artistId: artist.id } : {}),
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true }
      );

      insertedAlbums += result.upsertedCount;
    }

    for (const artist of artists) {
      const result = await db.collection("artists").updateOne(
        { id: artist.id },
        {
          $setOnInsert: {
            ...artist,
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true }
      );

      insertedArtists += result.upsertedCount;
    }

    for (const playlist of playlists) {
      const result = await db.collection("playlists").updateOne(
        { id: playlist.id },
        {
          $setOnInsert: {
            ...playlist,
            ownerId: null,
            source: "system",
            createdAt: now,
            updatedAt: now,
          },
        },
        { upsert: true }
      );

      insertedPlaylists += result.upsertedCount;
    }

    console.log("\n===== MOONWAVE CATALOGUE MIGRATION =====");
    console.log({
      songs: { total: songs.length, inserted: insertedSongs },
      albums: { total: albums.length, inserted: insertedAlbums },
      artists: { total: artists.length, inserted: insertedArtists },
      playlists: {
        total: playlists.length,
        inserted: insertedPlaylists,
      },
    });

    console.log("\nMigration completed successfully.");
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Catalogue migration failed:", error);
  process.exitCode = 1;
});
