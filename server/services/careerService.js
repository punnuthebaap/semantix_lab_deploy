import fs from "fs/promises";
import { AppError } from "../utils/AppError.js";
import { createCareerApplication } from "../repositories/careerRepository.js";
import { uploadToCloudinary } from "../utils/cloudinary.js";

export async function createCareerApplicationService(data, resumeFile) {
  if (!data) {
    throw new AppError("Career application data is required.", 400);
  }

  let resumeUrl = null;

  if (resumeFile) {
    try {
      const result = await uploadToCloudinary(resumeFile.path, {
        resource_type: "raw",
        folder: "semantix-career-resumes",
      });
      resumeUrl = result.secure_url;
    } finally {
      await fs.unlink(resumeFile.path).catch(() => {});
    }
  }

  return createCareerApplication({ ...data, resumeUrl });
}
