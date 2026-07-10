import { body } from "express-validator";

export const demoRequestValidator = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("company").trim().notEmpty().withMessage("Company is required."),
  body("email").trim().isEmail().withMessage("Valid email is required."),
  body("phone").trim().notEmpty().withMessage("Phone is required."),
  body("requestType").trim().notEmpty().withMessage("Request type is required."),
  body("message").trim().notEmpty().withMessage("Message is required."),
];
