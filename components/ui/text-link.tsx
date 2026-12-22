import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextLinkProps = ComponentProps<typeof Link> & { underline?: boolean };

export function TextLink({ underline, className, ...props }: TextLinkProps) {
  return (
    <Link
      className={cn(
        "text-sm font-semibold text-link transition hover:brightness-125",
        underline && "underline underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}
