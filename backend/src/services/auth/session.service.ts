
import { randomUUID } from "node:crypto";
import prisma from "../../config/database.js";
import {
  createAccessToken,
  createRefreshToken,
  hashRefreshToken,
  verifyRefreshToken,
} from "./token.service.js";

const REFRESH_TOKEN_DAYS = 7;

interface SessionMetadata {
  userAgent?: string;
  ipAddress?: string;
}

interface SessionUser {
  id: string;
  email: string;
  role: string;
}

function getSessionExpiry(): Date {
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + REFRESH_TOKEN_DAYS);
  return expiry;
}

export async function createSession(
  user: SessionUser,
  metadata: SessionMetadata = {}
) {
  const sessionId = randomUUID();

  const payload = {
    userId: user.id,
    sessionId,
  };

  const [accessToken, refreshToken] = await Promise.all([
    createAccessToken(payload),
    createRefreshToken(payload),
  ]);

  const expiresAt = getSessionExpiry();

  await prisma.authSession.create({
    data: {
      id: sessionId,
      userId: user.id,
      refreshTokenHash: hashRefreshToken(refreshToken),
      userAgent: metadata.userAgent,
      ipAddress: metadata.ipAddress,
      expiresAt,
    },
  });

  return {
    accessToken,
    refreshToken,
    expiresAt,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
}

export async function rotateSession(refreshToken: string) {
  const payload = await verifyRefreshToken(refreshToken);

  const session = await prisma.authSession.findUnique({
    where: { id: payload.sessionId },
    include: {
      user: true,
    },
  });

  if (
    !session ||
    session.userId !== payload.userId ||
    session.revokedAt ||
    session.expiresAt <= new Date() ||
    !session.user.isActive
  ) {
    throw new Error("Invalid or expired session.");
  }

  const submittedHash = hashRefreshToken(refreshToken);

  if (submittedHash !== session.refreshTokenHash) {
    throw new Error("Refresh token reuse detected.");
  }

  const newPayload = {
    userId: session.userId,
    sessionId: session.id,
  };

  const [newAccessToken, newRefreshToken] = await Promise.all([
    createAccessToken(newPayload),
    createRefreshToken(newPayload),
  ]);

  const updated = await prisma.authSession.updateMany({
    where: {
      id: session.id,
      refreshTokenHash: submittedHash,
      revokedAt: null,
      expiresAt: { gt: new Date() },
    },
    data: {
      refreshTokenHash: hashRefreshToken(newRefreshToken),
      expiresAt: getSessionExpiry(),
    },
  });

  if (updated.count !== 1) {
    throw new Error("Session rotation failed. Please log in again.");
  }

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
    user: {
      id: session.user.id,
      email: session.user.email,
      role: session.user.role,
    },
  };
}

export async function revokeSession(sessionId: string, userId: string) {
  return prisma.authSession.updateMany({
    where: {
      id: sessionId,
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
}

export async function revokeAllUserSessions(userId: string) {
  return prisma.authSession.updateMany({
    where: {
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
}
