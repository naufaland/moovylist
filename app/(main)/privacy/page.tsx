import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Privacy Policy · Moovylist" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 22, 2026">
      <p>
        This policy is a draft placeholder. Replace this text with your reviewed
        Privacy Policy before launch.
      </p>
      <h2 className="text-base font-semibold text-foreground">What we store</h2>
      <p>
        Your email, profile details (username, name, date of birth, optional
        gender), and the films you log.
      </p>
      <h2 className="text-base font-semibold text-foreground">
        Who can see it
      </h2>
      <p>Your profile and diary are private to your account.</p>
    </LegalPage>
  );
}
