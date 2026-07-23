import { getDb } from "../config/db.js";
import { toClientDoc } from "../utils/mongoHelpers.js";

export async function createDemoRequest(data) {
  const doc = { status: "pending", createdAt: new Date(), ...data };
  const result = await getDb().collection("demoRequests").insertOne(doc);
  return toClientDoc({ ...doc, _id: result.insertedId });
}
