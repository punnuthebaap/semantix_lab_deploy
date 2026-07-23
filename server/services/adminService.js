import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { signAccessToken } from "../utils/tokenUtils.js";
import { findAdminByUsername, createAdmin, countAdmins } from "../repositories/adminRepository.js";
import { listContactRequests, deleteContactRequest } from "../repositories/contactRepository.js";
import { listDemoRequests, deleteDemoRequest } from "../repositories/demoRepository.js";
import { listCareerApplications, deleteCareerApplication } from "../repositories/careerRepository.js";

export async function adminExistsService() {
  const count = await countAdmins();
  return count > 0;
}

export async function registerAdminService({ username, password }) {
  const existingCount = await countAdmins();
  if (existingCount > 0) {
    throw new AppError("An admin account already exists.", 403);
  }

  const normalizedUsername = String(username || "").trim();
  const existing = await findAdminByUsername(normalizedUsername);
  if (existing) {
    throw new AppError("An admin account already exists.", 403);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const admin = await createAdmin({ username: normalizedUsername, password: hashedPassword });

  const token = signAccessToken({ adminId: admin.id, role: "admin" }, "12h");
  return { token, admin: { id: admin.id, username: admin.username } };
}

export async function loginAdminService({ username, password }) {
  const admin = await findAdminByUsername(String(username || "").trim());
  if (!admin) {
    throw new AppError("Invalid username or password.", 401);
  }

  const passwordMatches = await bcrypt.compare(password, admin.password);
  if (!passwordMatches) {
    throw new AppError("Invalid username or password.", 401);
  }

  const token = signAccessToken({ adminId: admin.id, role: "admin" }, "12h");
  return { token, admin: { id: admin.id, username: admin.username } };
}

export async function listContactRequestsService(query) {
  return listContactRequests(query);
}

export async function listDemoRequestsService(query) {
  return listDemoRequests(query);
}

export async function listCareerApplicationsService(query) {
  return listCareerApplications(query);
}

export async function deleteContactRequestService(id) {
  const deleted = await deleteContactRequest(id);
  if (!deleted) {
    throw new AppError("Contact request not found.", 404);
  }
}

export async function deleteDemoRequestService(id) {
  const deleted = await deleteDemoRequest(id);
  if (!deleted) {
    throw new AppError("Demo request not found.", 404);
  }
}

export async function deleteCareerApplicationService(id) {
  const deleted = await deleteCareerApplication(id);
  if (!deleted) {
    throw new AppError("Career application not found.", 404);
  }
}
