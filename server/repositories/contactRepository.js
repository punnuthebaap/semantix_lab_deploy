import { getDb } from "../config/db.js";
import { toClientDoc } from "../utils/mongoHelpers.js";

export async function createContactRequest(data) {
  const doc = { status: "pending", createdAt: new Date(), ...data };
  const result = await getDb().collection("contactRequests").insertOne(doc);
  return toClientDoc({ ...doc, _id: result.insertedId });
}
