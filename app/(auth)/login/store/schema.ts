import { z } from "zod";
import { email } from "@/modules/auth/store/schema";

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});
