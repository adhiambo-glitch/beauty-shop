
import prisma from "../../config/database.js";
import type { UpdateProfileInput } from "../../validators/auth.validator.js";

export async function updateCustomerProfile(
  userId: string,
  input: UpdateProfileInput
) {
  const phone = input.phone?.trim() || null;

  if (phone) {
    const existingPhone = await prisma.user.findFirst({
      where: {
        phone,
        NOT: {
          id: userId,
        },
      },
      select: {
        id: true,
      },
    });

    if (existingPhone) {
      throw new Error("This phone number is already registered.");
    }
  }

  return prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      ...(input.firstName !== undefined && {
        firstName: input.firstName.trim(),
      }),
      ...(input.lastName !== undefined && {
        lastName: input.lastName.trim(),
      }),
      ...(input.phone !== undefined && {
        phone,
      }),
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
      updatedAt: true,
    },
  });
}
