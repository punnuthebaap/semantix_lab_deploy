import {
  getUserProfileService,
  loginUserService,
  logoutUserService,
  refreshTokenService,
  registerUserService,
} from "../services/authService.js";
import { AppError } from "../utils/AppError.js";

function buildCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

function sendAuthResponse(res, message, authPayload, statusCode = 200) {
  const { user, accessToken, refreshToken } = authPayload;
  res.cookie("refreshToken", refreshToken, buildCookieOptions());
  return res.status(statusCode).json({
    success: true,
    message,
    data: {
      token: accessToken,
      user,
    },
  });
}

export async function register(req, res, next) {
  try {
    const userPayload = await registerUserService(req.body);
    return sendAuthResponse(res, "User registered successfully.", userPayload, 201);
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const userPayload = await loginUserService(req.body);
    return sendAuthResponse(res, "Login successful.", userPayload);
  } catch (error) {
    return next(error);
  }
}

export async function refreshToken(req, res, next) {
  try {
    const refreshTokenValue = req.cookies?.refreshToken;
    const payload = await refreshTokenService(refreshTokenValue);
    res.cookie("refreshToken", payload.refreshToken, buildCookieOptions());
    return res.status(200).json({
      success: true,
      message: "Token refreshed successfully.",
      data: {
        token: payload.accessToken,
        user: payload.user,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function logout(req, res, next) {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new AppError("User not authenticated.", 401);
    }
    await logoutUserService(userId);
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful.",
      data: {},
    });
  } catch (error) {
    return next(error);
  }
}

export async function getMe(req, res, next) {
  try {
    const user = await getUserProfileService(req.user.userId);
    return res.status(200).json({ success: true, message: "Current user retrieved.", data: { user } });
  } catch (error) {
    return next(error);
  }
}
