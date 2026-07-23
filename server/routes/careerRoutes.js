import { Router } from "express";
import { createCareerApplication } from "../controllers/careerController.js";
import { validateRequest } from "../middleware/validation.js";
import { careerApplicationValidator } from "../validators/careerValidators.js";
import { uploadResume } from "../middleware/upload.js";
import { AppError } from "../utils/AppError.js";

const router = Router();

function handleUpload(req, res, next) {
  uploadResume(req, res, (error) => {
    if (error) {
      return next(new AppError(error.message || "Resume upload failed.", 400));
    }
    return next();
  });
}

router.post("/", handleUpload, careerApplicationValidator, validateRequest, createCareerApplication);

export default router;
