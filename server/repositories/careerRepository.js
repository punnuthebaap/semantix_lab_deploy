import { getDb } from "../config/db.js";
import { toClientDoc } from "../utils/mongoHelpers.js";

export async function createCareerApplication(data) {
  const doc = { resumeUrl: null, createdAt: new Date(), ...data };
  const result = await getDb().collection("careerApplications").insertOne(doc);
  return toClientDoc({ ...doc, _id: result.insertedId });
}
