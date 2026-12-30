import { Suspense } from "react";
import { AppNavbar } from "@/components/shared/AppNavbar";
import { Footer } from "@/components/shared/Footer";
import { OnboardingGate } from "@/modules/auth/components/OnboardingGate";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={null}>
        <OnboardingGate />
      </Suspense>
      <AppNavbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
