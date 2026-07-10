import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  createUser,
  findUserByEmail,
  findUserById,
  updateUser,
} from "../repositories/userRepository.js";
import {
  signAccessToken,
  signRefreshToken,
  hashToken,
  compareToken,
  verifyRefreshToken,
} from "../utils/tokenUtils.js";

function sanitizeUser(user) {
  const safeUser = { ...user };
  delete safeUser.password;
  delete safeUser.refreshToken;
  return safeUser;
}

export async function registerUserService({ name, email, password }) {
  const normalizedEmail = String(email).toLowerCase();
  const existingUser = await findUserByEmail(normalizedEmail);
  if (existingUser) {
    throw new AppError("User already exists.", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await createUser({
    name,
    email: normalizedEmail,
    password: hashedPassword,
  });

  const accessToken = signAccessToken({ userId: user.id });
  const refreshToken = signRefreshToken({ userId: user.id });
  const refreshTokenHash = await hashToken(refreshToken);
  await updateUser(user.id, { refreshToken: refreshTokenHash });

  return { user: sanitizeUser(user), accessToken, refreshToken };
}

export async function loginUserService({ email, password }) {
  const normalizedEmail = String(email).toLowerCase();
  const user = await findUserByEmail(normalizedEmail);
  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    throw new AppError("Invalid email or password.", 401);
  }

  const accessToken = signAccessToken({ userId: user.id });
  const refreshToken = signRefreshToken({ userId: user.id });
  const refreshTokenHash = await hashToken(refreshToken);
  await updateUser(user.id, { refreshToken: refreshTokenHash });

  return { user: sanitizeUser(user), accessToken, refreshToken };
}

export async function refreshTokenService(token) {
  if (!token) {
    throw new AppError("Refresh token missing.", 401);
  }

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw new AppError("Invalid or expired refresh token.", 401);
  }

  const user = await findUserById(payload.userId);
  if (!user || !user.refreshToken) {
    throw new AppError("Invalid refresh token.", 401);
  }

  const tokenMatches = await compareToken(token, user.refreshToken);
  if (!tokenMatches) {
    throw new AppError("Invalid refresh token.", 401);
  }

  const accessToken = signAccessToken({ userId: user.id });
  const refreshToken = signRefreshToken({ userId: user.id });
  const refreshTokenHash = await hashToken(refreshToken);
  await updateUser(user.id, { refreshToken: refreshTokenHash });

  return { user: sanitizeUser(user), accessToken, refreshToken };
}

export async function logoutUserService(userId) {
  await updateUser(userId, { refreshToken: null });
}

export async function getUserProfileService(userId) {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError("User not found.", 404);
  }
  return sanitizeUser(user);
}
