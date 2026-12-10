import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: clientPromise } = await import("../lib/mongodb");
  const client = await clientPromise;

  const doc = await client
    .db("moonDB")
    .collection("lyrics")
    .findOne({ id: "lyrics-becalive-en-logicpro-v2" });

  if (!doc) throw new Error("Logic Pro draft not found");

  const lines = doc.lines ?? [];
  console.log("TOTAL:", lines.length);
  console.log("TIMED:", lines.filter((line: any) => typeof line.time === "number").length);
  console.log("UNTIMED:", lines.filter((line: any) => typeof line.time !== "number").length);
  console.log("CONFIRMED BEATS:", lines.filter((line: any) => line.timingStatus === "beat-position-confirmed").length);
  console.log("BAR ESTIMATES:", lines.filter((line: any) => line.timingStatus === "bar-estimate").length);
  console.log("MANUAL POSITIONS:", lines.filter((line: any) => line.timingStatus === "manual-position-required").length);

  console.log("\nUNTIMED LINES:");
  console.dir(lines.filter((line: any) => typeof line.time !== "number"), { depth: null });

  console.log("\nBRIDGE CONFIRMED POSITIONS:");
  console.dir(lines.filter((line: any) => line.beat && line.bar >= 76 && line.bar <= 79), { depth: null });
}

main().catch((error) => {
  console.error("TIMING INSPECTION FAILED:", error);
  process.exitCode = 1;
});
