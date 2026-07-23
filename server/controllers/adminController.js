import {
  adminExistsService,
  registerAdminService,
  loginAdminService,
  listContactRequestsService,
  listDemoRequestsService,
  listCareerApplicationsService,
  deleteContactRequestService,
  deleteDemoRequestService,
  deleteCareerApplicationService,
} from "../services/adminService.js";

function parseListQuery(req) {
  return {
    search: req.query.search,
    page: req.query.page,
    limit: req.query.limit,
  };
}

export async function checkAdminExists(req, res, next) {
  try {
    const exists = await adminExistsService();
    return res.status(200).json({ success: true, message: "Admin existence checked.", data: { exists } });
  } catch (error) {
    return next(error);
  }
}

export async function register(req, res, next) {
  try {
    const result = await registerAdminService(req.body);
    return res.status(201).json({ success: true, message: "Admin account created.", data: result });
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const result = await loginAdminService(req.body);
    return res.status(200).json({ success: true, message: "Login successful.", data: result });
  } catch (error) {
    return next(error);
  }
}

export async function getContactRequests(req, res, next) {
  try {
    const result = await listContactRequestsService(parseListQuery(req));
    return res.status(200).json({ success: true, message: "Contact requests retrieved.", data: result });
  } catch (error) {
    return next(error);
  }
}

export async function getDemoRequests(req, res, next) {
  try {
    const result = await listDemoRequestsService(parseListQuery(req));
    return res.status(200).json({ success: true, message: "Demo requests retrieved.", data: result });
  } catch (error) {
    return next(error);
  }
}

export async function getCareerApplications(req, res, next) {
  try {
    const result = await listCareerApplicationsService(parseListQuery(req));
    return res.status(200).json({ success: true, message: "Career applications retrieved.", data: result });
  } catch (error) {
    return next(error);
  }
}

export async function removeContactRequest(req, res, next) {
  try {
    await deleteContactRequestService(req.params.id);
    return res.status(200).json({ success: true, message: "Contact request deleted.", data: {} });
  } catch (error) {
    return next(error);
  }
}

export async function removeDemoRequest(req, res, next) {
  try {
    await deleteDemoRequestService(req.params.id);
    return res.status(200).json({ success: true, message: "Demo request deleted.", data: {} });
  } catch (error) {
    return next(error);
  }
}

export async function removeCareerApplication(req, res, next) {
  try {
    await deleteCareerApplicationService(req.params.id);
    return res.status(200).json({ success: true, message: "Career application deleted.", data: {} });
  } catch (error) {
    return next(error);
  }
}
