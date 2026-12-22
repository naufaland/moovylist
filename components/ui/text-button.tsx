import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TextButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  underline?: boolean;
};

export function TextButton({
  underline,
  className,
  type = "button",
  ...props
}: TextButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "text-sm font-semibold text-link transition hover:brightness-125",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
        "disabled:cursor-not-allowed disabled:opacity-60",
        underline && "underline underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}
