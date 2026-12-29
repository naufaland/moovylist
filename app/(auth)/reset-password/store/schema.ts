import { z } from "zod";
import { password, PASSWORD_MISMATCH } from "@/modules/auth/store/schema";

export const updatePasswordSchema = z
  .object({ password, confirmPassword: z.string() })
  .refine((d) => d.password === d.confirmPassword, {
    message: PASSWORD_MISMATCH,
    path: ["confirmPassword"],
  });
