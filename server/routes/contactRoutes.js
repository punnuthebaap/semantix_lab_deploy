import { Router } from "express";
import { createContactRequest } from "../controllers/contactController.js";
import { validateRequest } from "../middleware/validation.js";
import { contactRequestValidator } from "../validators/contactValidators.js";

const router = Router();

router.post("/", contactRequestValidator, validateRequest, createContactRequest);

export default router;
