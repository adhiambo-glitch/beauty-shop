
import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import {
  register,
  login,
  refresh,
  logout,
  getProfile,
  updateProfile,
  changePassword,
} from "../../controllers/auth/auth.controller.js";

import { requireAuth } from "../../middleware/auth/auth.middleware.js";

import {
  registerSchema,
  loginSchema,
  refreshSchema,
  updateProfileSchema,
  changePasswordSchema,
} from "../../validators/auth.validator.js";

const router = Router();

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again later.",
  },
});

const passwordChangeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many password change attempts. Please try again later.",
  },
});

function validateBody(schema: {
  safeParse: (data: unknown) => {
    success: boolean;
    data?: unknown;
    error?: {
      issues: Array<{
        message: string;
        path: PropertyKey[];
      }>;
    };
  };
}) {
  return (
    req: import("express").Request,
    res: import("express").Response,
    next: import("express").NextFunction
  ) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Please check the submitted information.",
        errors: result.error?.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    req.body = result.data;
    next();
  };
}

// PUBLIC AUTHENTICATION ROUTES
router.post(
  "/register",
  authRateLimiter,
  validateBody(registerSchema),
  register
);

router.post(
  "/login",
  authRateLimiter,
  validateBody(loginSchema),
  login
);

router.post(
  "/refresh",
  authRateLimiter,
  validateBody(refreshSchema),
  refresh
);

// PROTECTED CUSTOMER ROUTES
router.get(
  "/me",
  requireAuth,
  getProfile
);

router.put(
  "/me",
  requireAuth,
  validateBody(updateProfileSchema),
  updateProfile
);

router.put(
  "/change-password",
  requireAuth,
  passwordChangeRateLimiter,
  validateBody(changePasswordSchema),
  changePassword
);

router.post(
  "/logout",
  requireAuth,
  logout
);

export default router;
