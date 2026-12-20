import type { LyricLine } from "../app/types/lyrics";
import type { LyricsDocument } from "../lib/db/types";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } = await import("../lib/mongodb");
  const client = await getMongoClient();

  const doc = await client
    .db("moonDB")
    .collection<LyricsDocument>("lyrics")
    .findOne({ id: "lyrics-becalive-en-logicpro-v2" });

  if (!doc) throw new Error("Logic Pro draft not found");

  const lines = doc.lines ?? [];
  console.log("TOTAL:", lines.length);
  console.log("TIMED:", lines.filter((line) => typeof line.time === "number").length);
  console.log("UNTIMED:", lines.filter((line) => typeof line.time !== "number").length);
  console.log("CONFIRMED BEATS:", lines.filter((line) => line.timingStatus === "beat-position-confirmed").length);
  console.log("BAR ESTIMATES:", lines.filter((line) => line.timingStatus === "bar-estimate").length);
  console.log("MANUAL POSITIONS:", lines.filter((line) => line.timingStatus === "manual-position-required").length);

  console.log("\nUNTIMED LINES:");
  console.dir(lines.filter((line) => typeof line.time !== "number"), { depth: null });

  console.log("\nBRIDGE CONFIRMED POSITIONS:");
  console.dir(lines.filter((line: LyricLine) => line.beat && typeof line.bar === "number" && line.bar >= 76 && line.bar <= 79), { depth: null });
}

main().catch((error) => {
  console.error("TIMING INSPECTION FAILED:", error);
  process.exitCode = 1;
});
