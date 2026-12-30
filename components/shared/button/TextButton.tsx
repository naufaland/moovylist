import type { ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textButtonVariants = cva(
  [
    "inline-flex items-center justify-center text-sm font-semibold transition",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-60",
  ],
  {
    variants: {
      variant: {
        primary:
          "rounded-xl bg-primary px-5 py-2.5 text-primary-foreground hover:brightness-110 focus-visible:outline-primary",
        secondary:
          "rounded-xl border border-border bg-secondary px-5 py-2.5 text-secondary-foreground hover:brightness-125 focus-visible:outline-border",
        ghost: "text-link hover:brightness-125 focus-visible:outline-link",
      },
    },
    defaultVariants: { variant: "ghost" },
  },
);

type TextButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof textButtonVariants> & {
    underline?: boolean;
  };

export function TextButton({
  variant,
  underline,
  className,
  type = "button",
  ...props
}: TextButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        textButtonVariants({ variant }),
        underline && "underline underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}
