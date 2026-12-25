import prisma from "../../config/database.js";
import {
  hashPassword,
  verifyPassword,
} from "./password.service.js";
import type { ChangePasswordInput } from "../../validators/auth.validator.js";

export async function changeCustomerPassword(
  userId: string,
  input: ChangePasswordInput
): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      passwordHash: true,
      isActive: true,
    },
  });

  if (!user || !user.isActive) {
    throw new Error("Customer account not found or inactive.");
  }

  const currentPasswordIsValid = await verifyPassword(
    input.currentPassword,
    user.passwordHash
  );

  if (!currentPasswordIsValid) {
    throw new Error("Your current password is incorrect.");
  }

  const newPasswordIsSame = await verifyPassword(
    input.newPassword,
    user.passwordHash
  );

  if (newPasswordIsSame) {
    throw new Error(
      "Your new password must be different from your current password."
    );
  }

  const newPasswordHash = await hashPassword(input.newPassword);

  await prisma.$transaction(async (transaction) => {
    const updated = await transaction.user.updateMany({
      where: {
        id: userId,
        passwordHash: user.passwordHash,
        isActive: true,
      },
      data: {
        passwordHash: newPasswordHash,
      },
    });

    if (updated.count !== 1) {
      throw new Error(
        "Your password could not be changed. Please try again."
      );
    }

    await transaction.authSession.updateMany({
      where: {
        userId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  });
}