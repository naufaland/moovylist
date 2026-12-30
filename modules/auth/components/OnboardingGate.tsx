import { redirect } from "next/navigation";
import { getNavUser } from "@/modules/auth/store/data";

/** Sends signed-in users without a completed profile to /create-profile. */
export async function OnboardingGate() {
  const user = await getNavUser();
  if (user?.needsOnboarding) redirect("/create-profile");
  return null;
}
