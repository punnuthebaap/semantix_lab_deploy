import { getPrismaClient } from "../config/db.js";

const prisma = getPrismaClient();

export async function createUser(userData) {
  return prisma.user.create({ data: userData });
}

export async function findUserByEmail(email) {
  return prisma.user.findUnique({ where: { email } });
}

export async function findUserById(id) {
  return prisma.user.findUnique({ where: { id } });
}

export async function findUserByRefreshToken(refreshTokenHash) {
  return prisma.user.findFirst({ where: { refreshToken: refreshTokenHash } });
}

export async function updateUser(id, data) {
  return prisma.user.update({ where: { id }, data });
}
