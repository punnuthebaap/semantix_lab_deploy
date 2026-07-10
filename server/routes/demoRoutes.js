import { Router } from "express";
import { createDemoRequest } from "../controllers/demoController.js";

const router = Router();

router.post("/", createDemoRequest);

export default router;
