import { getPrismaClient } from "../config/db.js";

const prisma = getPrismaClient();

export async function createContactRequest(data) {
  return prisma.contactRequest.create({ data });
}
