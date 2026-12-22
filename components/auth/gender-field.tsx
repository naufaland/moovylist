"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "female", label: "Female", icon: "/icons/gender-female.svg" },
  { value: "male", label: "Male", icon: "/icons/gender-male.svg" },
] as const;

type Gender = (typeof OPTIONS)[number]["value"];

function toGender(v?: string): Gender | null {
  return v === "female" || v === "male" ? v : null;
}

export function GenderField({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string;
}) {
  const [value, setValue] = useState<Gender | null>(toGender(defaultValue));

  return (
    <div className="flex flex-col gap-2">
      <p
        id={`${name}-label`}
        className="text-sm font-semibold tracking-[0.4px] text-foreground"
      >
        Gender (optional)
      </p>
      <input type="hidden" name={name} value={value ?? ""} />
      <div
        role="radiogroup"
        aria-labelledby={`${name}-label`}
        className="grid grid-cols-2 gap-2.5"
      >
        {OPTIONS.map((option) => {
          const selected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setValue(selected ? null : option.value)}
              className={cn(
                "flex h-[46px] items-center gap-2.5 rounded-control border bg-input-background px-3.5 text-sm text-foreground transition",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
                selected
                  ? "border-primary"
                  : "border-input hover:border-primary/50",
              )}
            >
              <Image
                src={option.icon}
                alt=""
                width={24}
                height={24}
                unoptimized
              />
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
