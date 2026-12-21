import { describe, expect, it } from "vitest";
import { safeNextPath } from "./safe-next";

describe("safeNextPath", () => {
  it("keeps same-site relative paths", () => {
    expect(safeNextPath("/watchlist?page=2")).toBe("/watchlist?page=2");
  });

  it("uses the provided fallback", () => {
    expect(safeNextPath("https://evil.com", "/home")).toBe("/home");
  });

  it.each([
    null,
    undefined,
    "",
    "watchlist",
    "//evil.com",
    "https://evil.com",
    "/\\evil.com",
  ])("falls back to / for %s", (input) => {
    expect(safeNextPath(input as string | null | undefined)).toBe("/");
  });
});
