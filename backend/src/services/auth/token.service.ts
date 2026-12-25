
import { SignJWT, jwtVerify } from "jose";
import { createHash, randomUUID } from "node:crypto";

const accessSecret = process.env.JWT_ACCESS_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET;

if (!accessSecret || !refreshSecret) {
  throw new Error("Authentication secrets are not configured.");
}

if (accessSecret.length < 86 || refreshSecret.length < 86) {
  throw new Error("Authentication secrets must contain at least 64 random bytes.");
}

const ACCESS_KEY = new TextEncoder().encode(accessSecret);
const REFRESH_KEY = new TextEncoder().encode(refreshSecret);

export interface TokenPayload {
  userId: string;
  sessionId: string;
}

export async function createAccessToken(
  payload: TokenPayload
): Promise<string> {
  return new SignJWT({
    userId: payload.userId,
    sessionId: payload.sessionId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setJti(randomUUID())
    .setIssuedAt()
    .setExpirationTime(
      process.env.ACCESS_TOKEN_EXPIRES_IN || "15m"
    )
    .sign(ACCESS_KEY);
}

export async function createRefreshToken(
  payload: TokenPayload
): Promise<string> {
  return new SignJWT({
    userId: payload.userId,
    sessionId: payload.sessionId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setJti(randomUUID())
    .setIssuedAt()
    .setExpirationTime(
      process.env.REFRESH_TOKEN_EXPIRES_IN || "7d"
    )
    .sign(REFRESH_KEY);
}

export async function verifyAccessToken(
  token: string
): Promise<TokenPayload> {
  const { payload } = await jwtVerify(token, ACCESS_KEY, {
    algorithms: ["HS256"],
  });

  if (
    typeof payload.userId !== "string" ||
    typeof payload.sessionId !== "string"
  ) {
    throw new Error("Invalid access token payload.");
  }

  return {
    userId: payload.userId,
    sessionId: payload.sessionId,
  };
}

export async function verifyRefreshToken(
  token: string
): Promise<TokenPayload> {
  const { payload } = await jwtVerify(token, REFRESH_KEY, {
    algorithms: ["HS256"],
  });

  if (
    typeof payload.userId !== "string" ||
    typeof payload.sessionId !== "string"
  ) {
    throw new Error("Invalid refresh token payload.");
  }

  return {
    userId: payload.userId,
    sessionId: payload.sessionId,
  };
}

export function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
