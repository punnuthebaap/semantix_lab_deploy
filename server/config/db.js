import dns from "dns";
import { MongoClient } from "mongodb";

// Some networks/resolvers don't forward SRV queries, which mongodb+srv://
// URIs depend on. Falling back to public resolvers avoids spurious
// ECONNREFUSED errors on those networks.
dns.setServers([...dns.getServers(), "8.8.8.8", "1.1.1.1"]);

let client;
let db;

export async function connectDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables.");
  }

  client = new MongoClient(process.env.DATABASE_URL);
  await client.connect();
  db = client.db();

  await db.collection("users").createIndex({ email: 1 }, { unique: true });
}

export function getDb() {
  if (!db) {
    throw new Error("Database not connected. Call connectDatabase() first.");
  }
  return db;
}
