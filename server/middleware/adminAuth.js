import { verifyAccessToken } from "../utils/tokenUtils.js";
import { AppError } from "../utils/AppError.js";

export function protectAdmin(req, _res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return next(new AppError("Not authorized. Token missing.", 401));
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return next(new AppError("Not authorized. Token missing.", 401));
  }

  try {
    const decoded = verifyAccessToken(token);
    if (decoded.role !== "admin") {
      return next(new AppError("Not authorized as admin.", 403));
    }
    req.admin = decoded;
    return next();
  } catch {
    return next(new AppError("Not authorized. Invalid or expired token.", 401));
  }
}
