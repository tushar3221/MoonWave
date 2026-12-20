import dotenv from "dotenv";
import { mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { lyrics as officialLyrics } from "../app/components/player/lyrics/lyrics";
import { getBecaliveAudioSource } from "../app/player/becaliveAudioExperiences";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } =
    await import("../lib/mongodb");

  const client = await getMongoClient();

  try {
    const db = client.db("moonDB");
    const songs = db.collection("songs");
    const lyrics = db.collection("lyrics");

    const song = await songs.findOne({ id: "becalive" });

    if (!song) throw new Error("BECALIVE not found.");

    if (officialLyrics.length !== 129) {
      throw new Error("Expected exactly 129 official lines.");
    }

    const lines = officialLyrics.map(line => ({
      ...line
    }));

    for (let i = 0; i < lines.length; i++) {
      const time = lines[i].time;

      if (
        typeof time !== "number" ||
        !Number.isFinite(time) ||
        time < 0 ||
        (i > 0 && time <= lines[i - 1].time!)
      ) {
        throw new Error(`Invalid timing at line ${i + 1}`);
      }
    }

    const previous = await lyrics.find({
      songId: "becalive"
    }).toArray();

    const backup = join(
      homedir(),
      "MoonWave-Backups",
      "LyricsDatabase-" + Date.now()
    );

    mkdirSync(backup, { recursive: true });

    writeFileSync(
      join(backup, "lyrics.json"),
      JSON.stringify(previous, null, 2)
    );

    writeFileSync(
      join(backup, "song.json"),
      JSON.stringify(song, null, 2)
    );

    console.log("DATABASE BACKUP:", backup);

    const audioUrl = getBecaliveAudioSource("master");
    const id = "lyrics-becalive-en-official-v3";
    const now = new Date();

    await lyrics.updateOne(
      { id },
      {
        $set: {
          songId: "becalive",
          audioExperienceId: null,
          audioUrl,
          language: "en",
          status: "published",
          syncType: "line",
          source: {
            type: "original",
            attribution: "Moon Gupta",
            reference: "Official handwritten lyrics, December 10, 2026"
          },
          lines,
          updatedAt: now
        },
        $setOnInsert: {
          id,
          createdAt: now
        }
      },
      { upsert: true }
    );

    await songs.updateOne(
      { id: "becalive" },
      {
        $set: {
          audio: audioUrl,
          lyrics: lines,
          updatedAt: now
        }
      }
    );

    await lyrics.updateMany(
      {
        songId: "becalive",
        id: { $ne: id },
        language: "en",
        audioExperienceId: null,
        status: "published"
      },
      {
        $set: {
          status: "draft",
          updatedAt: now
        }
      }
    );

    const published = await lyrics.findOne({
      id,
      status: "published"
    });

    if (!published || published.lines.length !== 129) {
      throw new Error("Publication verification failed.");
    }

    console.log("SUCCESS: Official lyrics V3 published.");
    console.log("RECORD:", id);
    console.log("STATUS:", published.status);
    console.log("LINES:", published.lines.length);
    console.log("SYNC TYPE:", published.syncType);
    console.log("AUDIO URL:", published.audioUrl);
    console.log("FIRST LINE:", published.lines[0]);
    console.log("LAST LINE:", published.lines.at(-1));

  } finally {
    await client.close();
  }
}

main().catch(error => {
  console.error("PUBLICATION FAILED:", error);
  process.exitCode = 1;
});
