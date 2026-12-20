import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const [
    { default: getMongoClient },
    { songs },
  ] = await Promise.all([
    import("../lib/mongodb"),
    import("../app/data/songs"),
  ]);

  const client = await getMongoClient();

  try {
    const db = client.db("moonDB");
    const lyricsCollection = db.collection("lyrics");
    const now = new Date();

    let migrated = 0;
    let skipped = 0;

    for (const song of songs) {
      if (!song.lyrics?.length) {
        skipped += 1;
        continue;
      }

      const id = `lyrics-${song.id}-en-original`;

      await lyricsCollection.updateOne(
        { id },
        {
          $set: {
            songId: song.id,
            audioExperienceId: null,
            audioUrl: song.audio,
            language: "en",
            status: "published",
            syncType: song.lyrics.every(
              (line) => typeof line.time === "number"
            )
              ? "line"
              : "none",
            source: {
              type: "user-provided",
              attribution: "Provided by the artist.",
            },
            lines: song.lyrics,
            updatedAt: now,
          },
          $setOnInsert: {
            id,
            createdAt: now,
          },
        },
        { upsert: true }
      );

      migrated += 1;
      console.log(`Migrated: ${song.title} (${song.lyrics.length} lines)`);
    }

    console.log("\n===== LYRICS MIGRATION =====");
    console.log({ migrated, skipped });
    console.log("Lyrics migration completed.");
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Lyrics migration failed:", error);
  process.exitCode = 1;
});
