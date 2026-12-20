import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const [
    { default: getMongoClient },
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

  const client = await getMongoClient();

  try {
    const db = client.db("moonDB");
    const now = new Date();

    const artistForName = (name: string) =>
      artists.find((artist) => artist.name === name);

    const albumForTitle = (title: string) =>
      albums.find((album) => album.title === title);


    const activePlaylistIds = playlists.map((p) => p.id);

    const deletedPlaylists = await db.collection("playlists").deleteMany({
      source: "system",
      id: { $nin: activePlaylistIds },
    });

    let upsertedSongs = 0;
    let upsertedAlbums = 0;
    let upsertedArtists = 0;
    let upsertedPlaylists = 0;

    for (const song of songs) {
      const { liked: _liked, downloaded: _downloaded, ...catalogueSong } = song;
      void _liked;
      void _downloaded;

      const artist = artistForName(song.artist);
      const album = albumForTitle(song.album);

      const result = await db.collection("songs").updateOne(
        { id: song.id },
        {
          $set: {
            ...catalogueSong,
            ...(artist ? { artistId: artist.id } : {}),
            ...(album ? { albumId: album.id } : {}),
            updatedAt: now,
          },
          $setOnInsert: {
            createdAt: now,
          },
        },
        { upsert: true }
      );

      upsertedSongs += result.upsertedCount;
    }

    for (const album of albums) {
      const artist = artistForName(album.artist);

      const result = await db.collection("albums").updateOne(
        { id: album.id },
        {
          $set: {
            ...album,
            ...(artist ? { artistId: artist.id } : {}),
            updatedAt: now,
          },
          $setOnInsert: {
            createdAt: now,
          },
        },
        { upsert: true }
      );

      upsertedAlbums += result.upsertedCount;
    }

    for (const artist of artists) {
      const result = await db.collection("artists").updateOne(
        { id: artist.id },
        {
          $set: {
            ...artist,
            updatedAt: now,
          },
          $setOnInsert: {
            createdAt: now,
          },
        },
        { upsert: true }
      );

      upsertedArtists += result.upsertedCount;
    }

    for (const playlist of playlists) {
      const result = await db.collection("playlists").updateOne(
        { id: playlist.id },
        {
          $set: {
            ...playlist,
            updatedAt: now,
          },
          $setOnInsert: {
            ownerId: null,
            source: "system",
            createdAt: now,
          },
        },
        { upsert: true }
      );

      upsertedPlaylists += result.upsertedCount;
    }

    console.log("\n===== MOONWAVE CATALOGUE SYNC =====");
    console.log({
      songs: { total: songs.length, upserted: upsertedSongs },
      albums: { total: albums.length, upserted: upsertedAlbums },
      artists: { total: artists.length, upserted: upsertedArtists },
      playlists: {
        total: playlists.length,
        upserted: upsertedPlaylists,
        pruned: deletedPlaylists.deletedCount,
      },
    });

    console.log("\nCatalogue sync completed successfully.");
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Catalogue sync failed:", error);
  process.exitCode = 1;
});
