import { MongoClient } from "mongodb";

const options = {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 10000,
};

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export default async function getMongoClient(): Promise<MongoClient> {
  if (global._mongoClientPromise) {
    return global._mongoClientPromise;
  }

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI environment variable is required.");
  }

  const client = new MongoClient(uri, options);
  const attempt = client.connect();

  global._mongoClientPromise = attempt;

  try {
    return await attempt;
  } catch (error) {
    if (global._mongoClientPromise === attempt) {
      global._mongoClientPromise = undefined;
    }

    await client.close().catch(() => {});
    throw error;
  }
}
