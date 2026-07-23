import { body } from "express-validator";

export const adminLoginValidator = [
  body("username").trim().notEmpty().withMessage("Username is required."),
  body("password").notEmpty().withMessage("Password is required."),
];

export const adminRegisterValidator = [
  body("username").trim().isLength({ min: 3 }).withMessage("Username must be at least 3 characters."),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters."),
];
