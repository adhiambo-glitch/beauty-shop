
import prisma from "../../config/database.js";
import {
  hashPassword,
  verifyPassword,
} from "./password.service.js";
import { createSession } from "./session.service.js";
import type {
  RegisterInput,
  LoginInput,
} from "../../validators/auth.validator.js";

interface SessionMetadata {
  userAgent?: string;
  ipAddress?: string;
}

export async function registerUser(
  input: RegisterInput,
  metadata: SessionMetadata = {}
) {
  const email = input.email.toLowerCase().trim();

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingUser) {
    throw new Error("An account with this email already exists.");
  }

  const passwordHash = await hashPassword(input.password);

  const phone = input.phone?.trim() || undefined;

  if (phone) {
    const existingPhone = await prisma.user.findUnique({
      where: { phone },
      select: { id: true },
    });

    if (existingPhone) {
      throw new Error("An account with this phone number already exists.");
    }
  }

  const user = await prisma.user.create({
    data: {
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email,
      passwordHash,
      phone,
      role: "CUSTOMER",
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      role: true,
    },
  });

  const session = await createSession(user, metadata);

  return {
    user,
    session,
  };
}

export async function loginUser(
  input: LoginInput,
  metadata: SessionMetadata = {}
) {
  const email = input.email.toLowerCase().trim();

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || !user.isActive) {
    throw new Error("Invalid email or password.");
  }

  const passwordIsValid = await verifyPassword(
    input.password,
    user.passwordHash
  );

  if (!passwordIsValid) {
    throw new Error("Invalid email or password.");
  }

  const session = await createSession(user, metadata);

  return {
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
    session,
  };
}
