import { body } from "express-validator";

export const careerApplicationValidator = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").trim().isEmail().withMessage("Valid email is required."),
  body("phone").trim().notEmpty().withMessage("Phone is required."),
  body("experience").trim().notEmpty().withMessage("Experience is required."),
  body("skills").trim().notEmpty().withMessage("Skills are required."),
  body("resumeUrl")
    .optional()
    .isURL()
    .withMessage("Resume URL must be valid if provided."),
];
