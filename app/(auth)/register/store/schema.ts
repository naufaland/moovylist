import { z } from "zod";
import {
  email,
  password,
  PASSWORD_MISMATCH,
} from "@/modules/auth/store/schema";

const terms = z
  .string({ error: "You must accept the Terms and Privacy Policy." })
  .refine((v) => v === "on", {
    message: "You must accept the Terms and Privacy Policy.",
  });

export const signUpSchema = z
  .object({ email, password, confirmPassword: z.string(), terms })
  .refine((d) => d.password === d.confirmPassword, {
    message: PASSWORD_MISMATCH,
    path: ["confirmPassword"],
  });
