"use client";

import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Field as UiField,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/shared/input/InputGroup";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function parse(v: string): Date | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return undefined;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const day = Number(m[3]);
  const d = new Date(y, mo - 1, day);
  if (d.getFullYear() !== y || d.getMonth() !== mo - 1 || d.getDate() !== day) {
    return undefined;
  }
  return d;
}

function format(d: Date) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

type DateFieldProps = {
  label: string;
  name: string;
  max: string;
  defaultValue?: string;
  hint?: string;
  errors?: string[];
};

export function DateField({
  label,
  name,
  max,
  defaultValue,
  hint,
  errors,
}: DateFieldProps) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const hasError = Boolean(errors?.length);
  const selected = parse(value);
  const maxDate = parse(max);

  return (
    <UiField data-invalid={hasError || undefined} className="gap-1">
      <FieldLabel
        htmlFor={name}
        className="text-sm font-semibold tracking-[0.4px]"
      >
        {label}
      </FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <InputGroup className="h-12 rounded-control border-input bg-input-background dark:bg-input-background">
          <InputGroupInput
            id={name}
            name={name}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="YYYY-MM-DD"
            inputMode="numeric"
            autoComplete="bday"
            required
            aria-invalid={hasError || undefined}
            className="text-sm tracking-[0.4px]"
          />
          <InputGroupAddon align="inline-end" className="pr-3">
            <PopoverTrigger
              aria-label="Choose date from calendar"
              className="rounded text-muted-foreground transition hover:text-foreground"
            >
              <CalendarIcon className="size-5" />
            </PopoverTrigger>
          </InputGroupAddon>
        </InputGroup>
        <PopoverContent align="end" className="w-auto p-0">
          <Calendar
            mode="single"
            captionLayout="dropdown"
            selected={selected}
            defaultMonth={selected ?? maxDate}
            startMonth={new Date(1900, 0)}
            endMonth={maxDate}
            disabled={maxDate ? { after: maxDate } : undefined}
            onSelect={(d) => {
              if (d) {
                setValue(format(d));
                setOpen(false);
              }
            }}
          />
        </PopoverContent>
      </Popover>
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
