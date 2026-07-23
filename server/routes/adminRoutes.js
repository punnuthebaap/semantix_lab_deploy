import { Router } from "express";
import {
  checkAdminExists,
  register,
  login,
  getContactRequests,
  getDemoRequests,
  getCareerApplications,
  removeContactRequest,
  removeDemoRequest,
  removeCareerApplication,
} from "../controllers/adminController.js";
import { protectAdmin } from "../middleware/adminAuth.js";
import { validateRequest } from "../middleware/validation.js";
import { adminLoginValidator, adminRegisterValidator } from "../validators/adminValidators.js";

const router = Router();

router.get("/exists", checkAdminExists);
router.post("/register", adminRegisterValidator, validateRequest, register);
router.post("/login", adminLoginValidator, validateRequest, login);
router.get("/contact-requests", protectAdmin, getContactRequests);
router.get("/demo-requests", protectAdmin, getDemoRequests);
router.get("/career-applications", protectAdmin, getCareerApplications);
router.delete("/contact-requests/:id", protectAdmin, removeContactRequest);
router.delete("/demo-requests/:id", protectAdmin, removeDemoRequest);
router.delete("/career-applications/:id", protectAdmin, removeCareerApplication);

export default router;
