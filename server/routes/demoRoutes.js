import { Router } from "express";
import { createDemoRequest } from "../controllers/demoController.js";
import { validateRequest } from "../middleware/validation.js";
import { demoRequestValidator } from "../validators/demoValidators.js";

const router = Router();

router.post("/", demoRequestValidator, validateRequest, createDemoRequest);

export default router;
