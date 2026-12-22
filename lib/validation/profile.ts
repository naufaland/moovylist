import { z } from "zod";

function isRealDate(v: string) {
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

export const createProfileSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,20}$/, "Use 3–20 letters, numbers, or underscores."),
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(50, "Use at most 50 characters."),
  birthDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD.")
    .refine(isRealDate, "Enter a real date.")
    .refine(
      (v) => v >= "1900-01-01" && v <= new Date().toISOString().slice(0, 10),
      "Enter a date between 1900 and today.",
    ),
  gender: z.preprocess(
    (v) => (v === "" ? null : v),
    z.enum(["female", "male"]).nullish(),
  ),
});
