import { createContactRequestService } from "../services/contactService.js";

export async function createContactRequest(req, res, next) {
  try {
    const result = await createContactRequestService(req.body);
    return res.status(201).json({ success: true, message: "Contact request submitted successfully.", data: result });
  } catch (error) {
    return next(error);
  }
}
