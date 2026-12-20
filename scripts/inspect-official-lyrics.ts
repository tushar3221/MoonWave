import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } =
    await import("../lib/mongodb");

  const client = await getMongoClient();

  try {
    const db = client.db("moonDB");

    const song = await db.collection("songs").findOne(
      { id: "becalive" },
      { projection: { _id: 0, id: 1, audio: 1 } }
    );

    console.log("CURRENT SONG:", song);

    const records = await db.collection("lyrics")
      .find({ songId: "becalive" })
      .toArray();

    console.table(records.map(record => ({
      id: record.id,
      status: record.status,
      audioUrl: record.audioUrl,
      edition: record.audioExperienceId ?? "master",
      language: record.language,
      syncType: record.syncType,
      lines: record.lines?.length
    })));
  } finally {
    await client.close();
  }
}

main().catch(error => {
  console.error("INSPECTION FAILED:", error);
  process.exitCode = 1;
});
