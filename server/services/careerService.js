import { AppError } from "../utils/AppError.js";
import { createCareerApplication } from "../repositories/careerRepository.js";

export async function createCareerApplicationService(data) {
  if (!data) {
    throw new AppError("Career application data is required.", 400);
  }
  return createCareerApplication(data);
}
