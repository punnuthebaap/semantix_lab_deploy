import { getDb } from "../config/db.js";
import { toClientDoc, toObjectId, buildSearchFilter, paginateCollection } from "../utils/mongoHelpers.js";

function collection() {
  return getDb().collection("careerApplications");
}

export async function createCareerApplication(data) {
  const doc = { resumeUrl: null, createdAt: new Date(), ...data };
  const result = await collection().insertOne(doc);
  return toClientDoc({ ...doc, _id: result.insertedId });
}

export async function listCareerApplications({ search, page, limit } = {}) {
  const filter = buildSearchFilter(search, ["name", "email", "phone", "experience", "skills"]);
  return paginateCollection(collection(), filter, { page, limit });
}

export async function deleteCareerApplication(id) {
  const objectId = toObjectId(id);
  if (!objectId) return false;
  const result = await collection().deleteOne({ _id: objectId });
  return result.deletedCount > 0;
}
