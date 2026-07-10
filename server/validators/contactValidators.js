import { body } from "express-validator";

export const contactRequestValidator = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").trim().isEmail().withMessage("Valid email is required."),
  body("phone").trim().notEmpty().withMessage("Phone is required."),
  body("message").trim().notEmpty().withMessage("Message is required."),
];
