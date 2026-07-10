import { AppError } from "../utils/AppError.js";
import { createContactRequest } from "../repositories/contactRepository.js";

export async function createContactRequestService(data) {
  if (!data) {
    throw new AppError("Contact request data is required.", 400);
  }
  return createContactRequest(data);
}
