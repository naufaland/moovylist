import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = { title: "Terms of Service · Moovylist" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 22, 2026">
      <p>
        These terms are a draft placeholder. Replace this text with your
        reviewed Terms of Service before launch.
      </p>
      <h2 className="text-base font-semibold text-foreground">Your account</h2>
      <p>You are responsible for keeping your login details secure.</p>
      <h2 className="text-base font-semibold text-foreground">Your content</h2>
      <p>Diary entries, ratings, and notes you add remain yours.</p>
    </LegalPage>
  );
}
