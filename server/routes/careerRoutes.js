import { Router } from "express";
import { createCareerApplication } from "../controllers/careerController.js";
import { validateRequest } from "../middleware/validation.js";
import { careerApplicationValidator } from "../validators/careerValidators.js";

const router = Router();

router.post("/", careerApplicationValidator, validateRequest, createCareerApplication);

export default router;
