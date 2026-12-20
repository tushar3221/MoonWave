import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { default: getMongoClient } = await import("../lib/mongodb");
  const { ensureDatabaseIndexes } = await import("../lib/db/indexes");

  const client = await getMongoClient();

  try {
    const result = await ensureDatabaseIndexes();
    console.log(result);

    const db = client.db("moonDB");
    const collections = await db.listCollections().toArray();

    console.log("\nMOONWAVE COLLECTIONS:");

    for (const item of collections) {
      console.log(`\n${item.name}:`);

      const indexes = await db.collection(item.name).indexes();
      console.log(indexes.map((index) => index.name));
    }
  } catch (error) {
    console.error("Database setup failed:", error);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("Database connection failed:", error);
  process.exitCode = 1;
});
