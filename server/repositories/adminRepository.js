import { getDb } from "../config/db.js";
import { toClientDoc } from "../utils/mongoHelpers.js";

function collection() {
  return getDb().collection("admins");
}

export async function findAdminByUsername(username) {
  const doc = await collection().findOne({ username });
  return toClientDoc(doc);
}

export async function createAdmin(data) {
  const doc = { createdAt: new Date(), ...data };
  const result = await collection().insertOne(doc);
  return toClientDoc({ ...doc, _id: result.insertedId });
}

export async function countAdmins() {
  return collection().countDocuments({});
}
