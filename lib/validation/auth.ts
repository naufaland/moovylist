import { z } from "zod";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter a valid email address."));

const password = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(72, "Use at most 72 characters.");

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

const terms = z
  .string({ error: "You must accept the Terms and Privacy Policy." })
  .refine((v) => v === "on", {
    message: "You must accept the Terms and Privacy Policy.",
  });

const MISMATCH = "Passwords don’t match.";

export const signUpSchema = z
  .object({ email, password, confirmPassword: z.string(), terms })
  .refine((d) => d.password === d.confirmPassword, {
    message: MISMATCH,
    path: ["confirmPassword"],
  });

export const resetRequestSchema = z.object({ email });

export const updatePasswordSchema = z
  .object({ password, confirmPassword: z.string() })
  .refine((d) => d.password === d.confirmPassword, {
    message: MISMATCH,
    path: ["confirmPassword"],
  });
