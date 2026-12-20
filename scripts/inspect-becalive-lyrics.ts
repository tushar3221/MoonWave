import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } = await import("../lib/mongodb");
  const client = await getMongoClient();

  const records = await client
    .db("moonDB")
    .collection("lyrics")
    .find({ songId: "becalive" })
    .toArray();

  console.log("TOTAL RECORDS:", records.length);

  for (const record of records) {
    console.log("\n===== RECORD:", record.id, "=====");
    console.log("STATUS:", record.status);
    console.log("AUDIO URL:", record.audioUrl);
    console.log("SYNC TYPE:", record.syncType);
    console.log("LINE COUNT:", record.lines?.length);
    console.log("FIRST 15 LINES:");
    console.dir(record.lines?.slice(0, 15), { depth: null });
    console.log("LAST 10 LINES:");
    console.dir(record.lines?.slice(-10), { depth: null });
  }
}

main().catch((error) => {
  console.error("INSPECTION FAILED:", error);
  process.exitCode = 1;
});
