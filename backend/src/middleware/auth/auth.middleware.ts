
import type { Request, Response, NextFunction } from "express";
import prisma from "../../config/database.js";
import { verifyAccessToken } from "../../services/auth/token.service.js";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        sessionId: string;
        role: string;
      };
    }
  }
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authorization = req.headers.authorization;

    const bearerToken =
      authorization?.startsWith("Bearer ")
        ? authorization.slice(7).trim()
        : undefined;

    const accessToken =
      req.cookies?.gg_access || bearerToken;

    if (!accessToken || typeof accessToken !== "string") {
      res.status(401).json({
        success: false,
        message: "Authentication is required.",
      });
      return;
    }

    const payload = await verifyAccessToken(accessToken);

    const session = await prisma.authSession.findUnique({
      where: {
        id: payload.sessionId,
      },
      include: {
        user: {
          select: {
            id: true,
            role: true,
            isActive: true,
          },
        },
      },
    });

    if (
      !session ||
      session.userId !== payload.userId ||
      session.user.id !== payload.userId ||
      session.revokedAt !== null ||
      session.expiresAt <= new Date() ||
      !session.user.isActive
    ) {
      res.status(401).json({
        success: false,
        message: "Your session is invalid or has expired.",
      });
      return;
    }

    req.auth = {
      userId: session.user.id,
      sessionId: session.id,
      role: session.user.role,
    };

    next();
  } catch {
    res.status(401).json({
      success: false,
      message: "Authentication failed. Please log in again.",
    });
  }
}
