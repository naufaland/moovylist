"use client";

import { useId, useState } from "react";
import { useFormStatus } from "react-dom";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Field as UiField,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/shared/input/InputGroup";

type FieldProps = {
  label: string;
  name: string;
  type?: "text" | "email" | "password";
  placeholder?: string;
  autoComplete?: string;
  defaultValue?: string;
  icon?: React.ReactNode;
  hint?: string;
  errors?: string[];
  maxLength?: number;
};

export function Field({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
  defaultValue,
  icon,
  hint,
  errors,
  maxLength,
}: FieldProps) {
  const id = useId();
  const isPassword = type === "password";
  const [visible, setVisible] = useState(false);
  const hasError = Boolean(errors?.length);

  return (
    <UiField data-invalid={hasError || undefined} className="gap-1">
      <FieldLabel
        htmlFor={id}
        className="text-sm font-semibold tracking-[0.4px]"
      >
        {label}
      </FieldLabel>
      <InputGroup className="h-12 rounded-control border-input bg-input-background dark:bg-input-background">
        <InputGroupInput
          id={id}
          name={name}
          type={isPassword && visible ? "text" : type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          maxLength={maxLength}
          required
          aria-invalid={hasError || undefined}
          className="text-sm tracking-[0.4px]"
        />
        {icon ? (
          <InputGroupAddon className="pl-3.75 text-muted-foreground">
            {icon}
          </InputGroupAddon>
        ) : null}
        {isPassword ? (
          <InputGroupAddon align="inline-end" className="pr-2">
            <InputGroupButton
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={visible ? "Hide password" : "Show password"}
              aria-pressed={visible}
              onClick={() => setVisible((v) => !v)}
            >
              {visible ? <EyeOff /> : <Eye />}
            </InputGroupButton>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      {hasError ? (
        <FieldError className="text-xs tracking-[0.4px]">
          {errors![0]}
        </FieldError>
      ) : hint ? (
        <FieldDescription className="text-xs tracking-[0.4px]">
          {hint}
        </FieldDescription>
      ) : null}
    </UiField>
  );
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="h-12.5 w-full rounded-control text-sm font-semibold"
    >
      {pending ? "Please wait…" : children}
    </Button>
  );
}

export function FormAlert({
  error,
  message,
}: {
  error?: string;
  message?: string;
}) {
  if (!error && !message) return null;
  return (
    <p
      role={error ? "alert" : "status"}
      className={
        error
          ? "rounded-control border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
          : "rounded-control border border-primary/40 bg-primary/10 p-3 text-sm text-link"
      }
    >
      {error ?? message}
    </p>
  );
}
