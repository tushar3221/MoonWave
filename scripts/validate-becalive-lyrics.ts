import type { LyricsDocument, SongDocument } from "../lib/db/types";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } = await import("../lib/mongodb");
  const client = await getMongoClient();

  try {
    const db = client.db("moonDB");
    const song = await db.collection<SongDocument>("songs").findOne({ id: "becalive" });
    const draft = await db.collection<LyricsDocument>("lyrics").findOne({
      id: "lyrics-becalive-en-logicpro-v2",
    });

    if (!song || !draft) throw new Error("Song or Logic Pro draft not found");

    const lines = draft.lines ?? [];
    const checks = [
      ["Audio URL matches song", draft.audioUrl === song.audio],
      ["Exactly 111 lyric lines", lines.length === 111],
      ["Correct opening lyric", lines[0]?.text === "Be Alive"],
      ["Correct intro lyric", lines[1]?.text === "I was asleep but now I am becoming alive"],
      ["Correct mechanisms lyric", lines.some((line) => line.text === "We treat each other like mechanisms")],
      ["Correct bridge lyric", lines.some((line) => line.text === "Fear trapped inside towers")],
      ["Correct work lyric", lines.some((line) => line.text === "Work, consume, repeat")],
      ["Five confirmed bridge beat positions", lines.filter((line) => line.timingStatus === "beat-position-confirmed").length === 5],
      ["Six untimed manual-position lines", lines.filter((line) => line.timingStatus === "manual-position-required").length === 6],
      ["Draft remains unpublished", draft.status === "draft"],
    ];

    for (const [label, passed] of checks) {
      console.log(`${passed ? "PASS" : "FAIL"}: ${label}`);
    }

    console.log("\nSONG AUDIO:", song.audio);
    console.log("DRAFT STATUS:", draft.status);
    console.log("EXISTING PUBLISHED RECORDS:");
    console.dir(
      await db.collection<LyricsDocument>("lyrics").find({
        songId: "becalive",
        audioUrl: song.audio,
        language: "en",
        status: "published",
        $or: [{ audioExperienceId: null }, { audioExperienceId: { $exists: false } }],
      }).project({ id: 1, status: 1, syncType: 1, lines: 1 }).toArray(),
      { depth: 2 }
    );

    if (checks.some(([, passed]) => !passed)) {
      throw new Error("Validation failed. No records were changed.");
    }
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("VALIDATION FAILED:", error);
  process.exitCode = 1;
});
