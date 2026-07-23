import dns from "dns";
import { MongoClient } from "mongodb";

// Some networks/resolvers don't forward SRV queries, which mongodb+srv://
// URIs depend on. Falling back to public resolvers avoids spurious
// ECONNREFUSED errors on those networks.
dns.setServers([...dns.getServers(), "8.8.8.8", "1.1.1.1"]);

let client;
let db;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function connectDatabase(retries = 5, delayMs = 1500) {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables.");
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      client = new MongoClient(process.env.DATABASE_URL);
      await client.connect();
      db = client.db();

      await db.collection("users").createIndex({ email: 1 }, { unique: true });
      await db.collection("admins").createIndex({ username: 1 }, { unique: true });
      return;
    } catch (error) {
      db = undefined;
      if (attempt === retries) {
        throw error;
      }
      console.warn(`Database connection attempt ${attempt} failed, retrying in ${delayMs}ms...`);
      await sleep(delayMs);
    }
  }
}

export function getDb() {
  if (!db) {
    throw new Error("Database not connected. Call connectDatabase() first.");
  }
  return db;
}
