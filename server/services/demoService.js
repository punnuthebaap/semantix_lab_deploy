import { AppError } from "../utils/AppError.js";
import { createDemoRequest } from "../repositories/demoRepository.js";

export async function createDemoRequestService(data) {
  if (!data) {
    throw new AppError("Demo request data is required.", 400);
  }
  return createDemoRequest(data);
}
