import { getDb } from "../config/db.js";
import { toClientDoc, toObjectId, buildSearchFilter, paginateCollection } from "../utils/mongoHelpers.js";

function collection() {
  return getDb().collection("demoRequests");
}

export async function createDemoRequest(data) {
  const doc = { status: "pending", createdAt: new Date(), ...data };
  const result = await collection().insertOne(doc);
  return toClientDoc({ ...doc, _id: result.insertedId });
}

export async function listDemoRequests({ search, page, limit } = {}) {
  const filter = buildSearchFilter(search, ["name", "company", "email", "phone", "requestType", "message"]);
  return paginateCollection(collection(), filter, { page, limit });
}

export async function deleteDemoRequest(id) {
  const objectId = toObjectId(id);
  if (!objectId) return false;
  const result = await collection().deleteOne({ _id: objectId });
  return result.deletedCount > 0;
}
