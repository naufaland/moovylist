import { Suspense } from "react";
import { AuthCard } from "@/modules/auth/components/AuthShell";
import { CreateProfileForm } from "./components/CreateProfileForm";
import { requireProfileSetup } from "./store/data";

async function CreateProfileContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const { nextPath, today } = await requireProfileSetup(next);

  return (
    <AuthCard
      eyebrow="Your opening scene awaits"
      title="Make it yours"
      description="Choose a username and add a few details to get started."
    >
      <CreateProfileForm maxDate={today} next={nextPath} />
    </AuthCard>
  );
}

export default function CreateProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <CreateProfileContent searchParams={searchParams} />
    </Suspense>
  );
}
