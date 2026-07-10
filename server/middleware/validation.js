import { validationResult } from "express-validator";
import { AppError } from "../utils/AppError.js";

export function validateRequest(req, _res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = errors.array().map((error) => ({ field: error.param, message: error.msg }));
    return next(new AppError("Validation failed.", 400, formatted));
  }
  next();
}
