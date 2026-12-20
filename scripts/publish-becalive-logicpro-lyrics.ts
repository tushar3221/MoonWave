import type { LyricsDocument, SongDocument } from "../lib/db/types";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } = await import("../lib/mongodb");
  const client = await getMongoClient();

  try {
    const db = client.db("moonDB");
    const songs = db.collection<SongDocument>("songs");
    const lyrics = db.collection<LyricsDocument>("lyrics");

    const song = await songs.findOne({ id: "becalive" });
    if (!song) throw new Error("BECALIVE song not found.");

    const draft = await lyrics.findOne({
      id: "lyrics-becalive-en-logicpro-v2",
      songId: "becalive",
      audioUrl: song.audio,
      language: "en",
      status: "draft",
    });

    if (!draft) throw new Error("Expected Logic Pro draft not found.");

    const lines = draft.lines ?? [];
    const expectedPhrases = [
      "Be Alive",
      "I was asleep but now I am becoming alive",
      "We treat each other like mechanisms",
      "Fear trapped inside towers",
      "Work, consume, repeat",
      "But one awakened soul",
      "It was consciousness",
      "Maybe becoming human",
      "Is the purpose of life",
    ];

    if (lines.length !== 111) throw new Error(`Expected 111 lines; found ${lines.length}.`);

    for (const phrase of expectedPhrases) {
      if (!lines.some((line) => line.text === phrase)) {
        throw new Error(`Missing canonical lyric: ${phrase}`);
      }
    }

    const existingPublished = await lyrics.find({
      songId: "becalive",
      audioUrl: song.audio,
      language: "en",
      status: "published",
      $or: [
        { audioExperienceId: null },
        { audioExperienceId: { $exists: false } },
      ],
    }).toArray();

    if (existingPublished.length !== 1 ||
        existingPublished[0].id !== "lyrics-becalive-en-original") {
      throw new Error(
        `Unexpected published records: ${existingPublished.map((x) => x.id).join(", ")}`
      );
    }

    const now = new Date();

    const publishResult = await lyrics.updateOne(
      { id: draft.id, status: "draft" },
      {
        $set: {
          status: "published",
          syncType: "line",
          updatedAt: now,
        },
      }
    );

    if (publishResult.modifiedCount !== 1) {
      throw new Error("Could not publish the validated Logic Pro lyrics.");
    }

    const archiveResult = await lyrics.updateOne(
      { id: "lyrics-becalive-en-original", status: "published" },
      {
        $set: {
          status: "draft",
          updatedAt: now,
        },
      }
    );

    if (archiveResult.modifiedCount !== 1) {
      await lyrics.updateOne(
        { id: draft.id, status: "published" },
        { $set: { status: "draft", updatedAt: new Date() } }
      );
      throw new Error("Old published lyrics were not archived. New record reverted to draft.");
    }

    const active = await lyrics.findOne({
      id: draft.id,
      songId: "becalive",
      audioUrl: song.audio,
      status: "published",
    });

    if (!active || active.lines?.length !== 111) {
      throw new Error("Post-publication verification failed.");
    }

    console.log("BECALIVE LYRICS PUBLISHED");
    console.log("Active record:", active.id);
    console.log("Status:", active.status);
    console.log("Sync type:", active.syncType);
    console.log("Total lines:", active.lines.length);
    console.log("Timed lines:", active.lines.filter((line) => typeof line.time === "number").length);
    console.log("Untimed lines:", active.lines.filter((line) => typeof line.time !== "number").length);
    console.log("Previous record:", "lyrics-becalive-en-original", "-> draft");
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("PUBLICATION FAILED:", error);
  process.exitCode = 1;
});
