import { createDemoRequestService } from "../services/demoService.js";

export async function createDemoRequest(req, res, next) {
  try {
    const result = await createDemoRequestService(req.body);
    return res.status(201).json({ success: true, message: "Demo request submitted successfully.", data: result });
  } catch (error) {
    return next(error);
  }
}
