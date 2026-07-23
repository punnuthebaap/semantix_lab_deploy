import { getDb } from "../config/db.js";
import { toClientDoc, toObjectId } from "../utils/mongoHelpers.js";

function collection() {
  return getDb().collection("users");
}

export async function createUser(userData) {
  const now = new Date();
  const doc = {
    role: "user",
    refreshToken: null,
    createdAt: now,
    updatedAt: now,
    ...userData,
  };
  const result = await collection().insertOne(doc);
  return toClientDoc({ ...doc, _id: result.insertedId });
}

export async function findUserByEmail(email) {
  const doc = await collection().findOne({ email });
  return toClientDoc(doc);
}

export async function findUserById(id) {
  const objectId = toObjectId(id);
  if (!objectId) return null;
  const doc = await collection().findOne({ _id: objectId });
  return toClientDoc(doc);
}

export async function findUserByRefreshToken(refreshTokenHash) {
  const doc = await collection().findOne({ refreshToken: refreshTokenHash });
  return toClientDoc(doc);
}

export async function updateUser(id, data) {
  const objectId = toObjectId(id);
  if (!objectId) return null;
  const result = await collection().findOneAndUpdate(
    { _id: objectId },
    { $set: { ...data, updatedAt: new Date() } },
    { returnDocument: "after" }
  );
  return toClientDoc(result);
}
