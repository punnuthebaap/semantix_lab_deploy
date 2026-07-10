import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { AppError } from "./AppError.js";

export function signAccessToken(payload) {
  if (!process.env.JWT_SECRET) {
    throw new AppError("JWT_SECRET is not defined.", 500);
  }
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });
}

export function signRefreshToken(payload) {
  if (!process.env.JWT_REFRESH_SECRET) {
    throw new AppError("JWT_REFRESH_SECRET is not defined.", 500);
  }
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
}

export function verifyAccessToken(token) {
  if (!process.env.JWT_SECRET) {
    throw new AppError("JWT_SECRET is not defined.", 500);
  }
  return jwt.verify(token, process.env.JWT_SECRET);
}

export function verifyRefreshToken(token) {
  if (!process.env.JWT_REFRESH_SECRET) {
    throw new AppError("JWT_REFRESH_SECRET is not defined.", 500);
  }
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
}

export async function hashToken(token) {
  return bcrypt.hash(token, 10);
}

export async function compareToken(token, hashedToken) {
  return bcrypt.compare(token, hashedToken);
}
