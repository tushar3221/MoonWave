import type { LyricsDocument } from "../lib/db/types";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  console.log("1. Environment loaded:", Boolean(process.env.MONGODB_URI));

  const { default: getMongoClient } = await import("../lib/mongodb");
  const client = await getMongoClient();

  console.log("2. MongoDB connected:", typeof client.db);

  const doc = await client
    .db("moonDB")
    .collection<LyricsDocument>("lyrics")
    .findOne({ id: "lyrics-becalive-en-logicpro-v2" });

  if (!doc) throw new Error("Draft lyrics record not found.");

  console.log("3. Draft status:", doc.status);
  console.log("Total lines:", doc.lines.length);

  for (const text of [
    "But one awakened soul",
    "Can shatter generations of blindness",
    "Because real power",
    "It was never violence",
    "It was consciousness",
  ]) {
    const line = doc.lines.find((item) => item.text === text);
    console.log(text, line
      ? { bar: line.bar, beat: line.beat, time: line.time }
      : "NOT FOUND");
  }

  console.log("4. Verification complete.");
}

main().catch((error) => {
  console.error("VERIFICATION FAILED:", error);
  process.exitCode = 1;
});
