import { getPrismaClient } from "../config/db.js";

const prisma = getPrismaClient();

export async function createCareerApplication(data) {
  return prisma.careerApplication.create({ data });
}
