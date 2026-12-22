/** Accepts only same-site relative paths (single leading "/"); anything else falls back. */
export function safeNextPath(
  next: string | null | undefined,
  fallback = "/",
): string {
  if (
    !next ||
    !next.startsWith("/") ||
    next.startsWith("//") ||
    next.includes("\\")
  ) {
    return fallback;
  }
  try {
    const url = new URL(next, "http://localhost");
    if (url.origin !== "http://localhost") return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export function safePostLoginPath(next: string | null | undefined): string {
  const path = safeNextPath(next);
  return path === "/create-profile" || path.startsWith("/create-profile?")
    ? "/"
    : path;
}
