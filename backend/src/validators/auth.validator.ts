
import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .email("Please provide a valid email address.")
  .max(255)
  .transform((email) => email.toLowerCase());

const passwordSchema = z
  .string()
  .min(12, "Password must contain at least 12 characters.")
  .max(128, "Password cannot exceed 128 characters.")
  .regex(/[a-z]/, "Password must contain a lowercase letter.")
  .regex(/[A-Z]/, "Password must contain an uppercase letter.")
  .regex(/[0-9]/, "Password must contain a number.")
  .regex(
    /[^A-Za-z0-9]/,
    "Password must contain a special character."
  );

const firstNameSchema = z
  .string()
  .trim()
  .min(2, "First name must contain at least 2 characters.")
  .max(80);

const lastNameSchema = z
  .string()
  .trim()
  .min(2, "Last name must contain at least 2 characters.")
  .max(80);

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Phone number must contain at least 7 characters.")
  .max(30, "Phone number cannot exceed 30 characters.");

export const registerSchema = z
  .object({
    firstName: firstNameSchema,
    lastName: lastNameSchema,
    email: emailSchema,
    password: passwordSchema,
    phone: phoneSchema.optional().or(z.literal("")),
  })
  .strict();

export const loginSchema = z
  .object({
    email: emailSchema,
    password: z.string().min(1, "Password is required.").max(128),
  })
  .strict();

export const refreshSchema = z
  .object({
    refreshToken: z.string().min(1).max(4096).optional(),
  })
  .strict();

// CUSTOMER PROFILE UPDATE
export const updateProfileSchema = z
  .object({
    firstName: firstNameSchema.optional(),
    lastName: lastNameSchema.optional(),
    phone: phoneSchema.optional().or(z.literal("")),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "Provide at least one profile field to update.",
    }
  );

// CUSTOMER PASSWORD CHANGE
export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required.")
      .max(128),

    newPassword: passwordSchema,

    confirmNewPassword: z
      .string()
      .min(1, "Please confirm your new password.")
      .max(128),
  })
  .strict()
  .refine(
    (data) => data.newPassword === data.confirmNewPassword,
    {
      message: "New password confirmation does not match.",
      path: ["confirmNewPassword"],
    }
  );

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
