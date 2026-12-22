import { describe, expect, it } from "vitest";
import { signInSchema } from "./schema";

describe("signInSchema", () => {
  it("rejects an invalid email", () => {
    expect(
      signInSchema.safeParse({ email: "nope", password: "x" }).success,
    ).toBe(false);
  });
});
