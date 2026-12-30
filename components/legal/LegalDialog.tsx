"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TextButton } from "@/components/shared/button/TextButton";
import { TermsContent } from "./TermsContent";
import { PrivacyContent } from "./PrivacyContent";

const DOCS = {
  terms: { title: "Terms of Service", Content: TermsContent },
  privacy: { title: "Privacy Policy", Content: PrivacyContent },
} as const;

export function LegalDialog({
  doc,
  children,
}: {
  doc: keyof typeof DOCS;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { title, Content } = DOCS[doc];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <TextButton variant="ghost" type="button" underline>
          {children}
        </TextButton>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Last updated: December 2026</DialogDescription>
        </DialogHeader>
        <Content />
      </DialogContent>
    </Dialog>
  );
}
