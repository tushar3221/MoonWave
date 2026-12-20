import type { LyricsDocument } from "../lib/db/types";
import dotenv from "dotenv";
import { writeFile } from "node:fs/promises";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } = await import("../lib/mongodb");
  const client = await getMongoClient();

  try {
    const record = await client.db("moonDB").collection<LyricsDocument>("lyrics").findOne({
      id: "lyrics-becalive-en-logicpro-v2",
      songId: "becalive",
      audioUrl: "/songs/becalive.mp3",
      language: "en",
      status: "published",
    });

    if (!record || record.lines?.length !== 111) {
      throw new Error("Expected published 111-line BECALIVE lyrics were not found.");
    }

    const lines = record.lines.map((line) => ({
      ...(typeof line.time === "number" ? { time: line.time } : {}),
      text: line.text,
    }));

    const output = `export interface LyricLine {
  time?: number;
  text: string;
}

export const lyrics: LyricLine[] = ${JSON.stringify(lines, null, 2)};
`;

    await writeFile(
      "app/components/player/lyrics/lyrics.ts",
      output,
      "utf8"
    );

    console.log("STATIC LYRICS SYNCHRONIZED");
    console.log("Source:", record.id);
    console.log("Lines:", lines.length);
    console.log("Timed:", lines.filter((line) => line.time !== undefined).length);
    console.log("Untimed:", lines.filter((line) => line.time === undefined).length);
    console.log("Opening:", lines[0].text);
    console.log("Intro:", lines[1].text);
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("STATIC LYRICS SYNC FAILED:", error);
  process.exitCode = 1;
});
