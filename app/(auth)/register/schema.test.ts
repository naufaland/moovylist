import { describe, expect, it } from "vitest";
import { signUpSchema } from "./schema";

describe("signUpSchema", () => {
  it("trims and lowercases the email", () => {
    const result = signUpSchema.safeParse({
      email: "  Test@Example.com ",
      password: "password123",
      confirmPassword: "password123",
      terms: "on",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("test@example.com");
  });

  it("rejects short passwords", () => {
    const result = signUpSchema.safeParse({
      email: "a@b.com",
      password: "short",
      confirmPassword: "short",
      terms: "on",
    });
    expect(result.success).toBe(false);
  });

  it("rejects mismatched confirmation on the confirmPassword field", () => {
    const result = signUpSchema.safeParse({
      email: "a@b.com",
      password: "password123",
      confirmPassword: "password124",
      terms: "on",
    });
    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues[0].path).toEqual(["confirmPassword"]);
  });

  it("requires accepting the terms", () => {
    const result = signUpSchema.safeParse({
      email: "a@b.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.success).toBe(false);
  });
});
