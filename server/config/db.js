import { PrismaClient } from "@prisma/client";

let prisma;

export function getPrismaClient() {
  if (!prisma) {
    prisma = new PrismaClient();
  }
  return prisma;
}

export async function connectDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables.");
  }
  prisma = getPrismaClient();
  await prisma.$connect();
}
