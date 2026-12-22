import { z } from "zod";

function isRealDate(v: string): boolean {
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

export const createProfileSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      /^[a-z0-9_]{3,20}$/,
      "Use 3–20 characters: letters, numbers, or underscore.",
    ),
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(50, "Use 50 characters or fewer."),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose your birth date.")
    .refine(isRealDate, "Enter a valid birth date.")
    .refine(
      (v) => v >= "1900-01-01" && v <= new Date().toISOString().slice(0, 10),
      "Enter a valid birth date.",
    ),
  gender: z.enum(["female", "male"]).nullable(),
});
