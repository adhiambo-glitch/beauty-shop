
import type { Request, Response } from "express";

import {
  registerUser,
  loginUser,
} from "../../services/auth/auth.service.js";

import {
  rotateSession,
  revokeSession,
} from "../../services/auth/session.service.js";

import {
  updateCustomerProfile,
} from "../../services/auth/profile.service.js";

import {
  changeCustomerPassword,
} from "../../services/auth/password-management.service.js";

import prisma from "../../config/database.js";

const ACCESS_COOKIE = "gg_access";
const REFRESH_COOKIE = "gg_refresh";

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax" as const,
  path: "/",
};

const ACCESS_MAX_AGE = 15 * 60 * 1000;
const REFRESH_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

function setAuthCookies(
  res: Response,
  accessToken: string,
  refreshToken: string
) {
  res.cookie(ACCESS_COOKIE, accessToken, {
    ...cookieOptions,
    maxAge: ACCESS_MAX_AGE,
  });

  res.cookie(REFRESH_COOKIE, refreshToken, {
    ...cookieOptions,
    maxAge: REFRESH_MAX_AGE,
  });
}

function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, cookieOptions);
  res.clearCookie(REFRESH_COOKIE, cookieOptions);
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2002"
  );
}

function getSessionMetadata(req: Request) {
  return {
    userAgent: req.get("user-agent") || undefined,
    ipAddress: req.ip || undefined,
  };
}

// CUSTOMER REGISTRATION
export async function register(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const result = await registerUser(
      req.body,
      getSessionMetadata(req)
    );

    setAuthCookies(
      res,
      result.session.accessToken,
      result.session.refreshToken
    );

    res.status(201).json({
      success: true,
      message: "Your account has been created successfully.",
      data: {
        user: result.user,
      },
    });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      res.status(409).json({
        success: false,
        message: "An account with these details already exists.",
      });
      return;
    }

    if (
      error instanceof Error &&
      error.message.includes("already exists")
    ) {
      res.status(409).json({
        success: false,
        message: error.message,
      });
      return;
    }

    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create your account. Please try again.",
    });
  }
}

// CUSTOMER LOGIN
export async function login(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const result = await loginUser(
      req.body,
      getSessionMetadata(req)
    );

    setAuthCookies(
      res,
      result.session.accessToken,
      result.session.refreshToken
    );

    res.status(200).json({
      success: true,
      message: "Login successful.",
      data: {
        user: result.user,
      },
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Invalid email or password."
    ) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
      return;
    }

    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to log in. Please try again.",
    });
  }
}

// REFRESH AUTHENTICATION SESSION
export async function refresh(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE];

    if (!refreshToken || typeof refreshToken !== "string") {
      clearAuthCookies(res);

      res.status(401).json({
        success: false,
        message: "Authentication session is missing.",
      });
      return;
    }

    const result = await rotateSession(refreshToken);

    setAuthCookies(
      res,
      result.accessToken,
      result.refreshToken
    );

    res.status(200).json({
      success: true,
      message: "Session refreshed successfully.",
      data: {
        user: result.user,
      },
    });
  } catch (error) {
    clearAuthCookies(res);

    res.status(401).json({
      success: false,
      message: "Your session has expired. Please log in again.",
    });
  }
}

// CUSTOMER LOGOUT
export async function logout(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (req.auth) {
      await revokeSession(
        req.auth.sessionId,
        req.auth.userId
      );
    }

    clearAuthCookies(res);

    res.status(200).json({
      success: true,
      message: "You have been logged out successfully.",
    });
  } catch (error) {
    console.error("Logout error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to log out. Please try again.",
    });
  }
}

// GET CUSTOMER PROFILE
export async function getProfile(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (!req.auth) {
      res.status(401).json({
        success: false,
        message: "Authentication is required.",
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: {
        id: req.auth.userId,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        role: true,
        emailVerifiedAt: true,
        createdAt: true,
      },
    });

    if (!user) {
      res.status(404).json({
        success: false,
        message: "Customer account not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Customer profile retrieved successfully.",
      data: {
        user,
      },
    });
  } catch (error) {
    console.error("Profile retrieval error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve your profile.",
    });
  }
}

// UPDATE CUSTOMER PROFILE
export async function updateProfile(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (!req.auth) {
      res.status(401).json({
        success: false,
        message: "Authentication is required.",
      });
      return;
    }

    const user = await updateCustomerProfile(
      req.auth.userId,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Your profile has been updated successfully.",
      data: {
        user,
      },
    });
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      res.status(409).json({
        success: false,
        message: "This phone number is already registered.",
      });
      return;
    }

    if (
      error instanceof Error &&
      error.message === "This phone number is already registered."
    ) {
      res.status(409).json({
        success: false,
        message: error.message,
      });
      return;
    }

    console.error("Profile update error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update your profile. Please try again.",
    });
  }
}

// CHANGE CUSTOMER PASSWORD
export async function changePassword(
  req: Request,
  res: Response
): Promise<void> {
  try {
    if (!req.auth) {
      res.status(401).json({
        success: false,
        message: "Authentication is required.",
      });
      return;
    }

    await changeCustomerPassword(
      req.auth.userId,
      req.body
    );

    clearAuthCookies(res);

    res.status(200).json({
      success: true,
      message:
        "Your password has been changed successfully. Please log in again.",
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Your current password is incorrect."
    ) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
      return;
    }

    if (
      error instanceof Error &&
      error.message ===
        "Your new password must be different from your current password."
    ) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
      return;
    }

    if (
      error instanceof Error &&
      error.message === "Customer account not found or inactive."
    ) {
      res.status(404).json({
        success: false,
        message: "Customer account not found or inactive.",
      });
      return;
    }

    console.error("Password change error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to change your password. Please try again.",
    });
  }
}
