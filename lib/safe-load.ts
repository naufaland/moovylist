import "server-only";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

/** Runs a loader and returns `fallback` when it fails. Call it outside "use cache". */
export async function safeLoad<T>(
  label: string,
  load: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await load();
  } catch (error) {
    // Let Next.js handle its own internal errors (redirect, notFound, etc.).
    unstable_rethrow(error);
    // Keep the fallback out of the prerendered page, so the next visit retries.
    await connection();
    console.error(`safeLoad(${label}):`, error);
    return fallback;
  }
}
