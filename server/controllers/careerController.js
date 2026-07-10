import { createCareerApplicationService } from "../services/careerService.js";

export async function createCareerApplication(req, res, next) {
  try {
    const result = await createCareerApplicationService(req.body);
    return res.status(201).json({ success: true, message: "Career application submitted successfully.", data: result });
  } catch (error) {
    return next(error);
  }
}
