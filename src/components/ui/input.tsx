import * as React from "react";
import { cn } from "@/lib/utils";

// Helper to convert English digits to Persian digits
export const toPersianDigits = (str: string) =>
  str.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[parseInt(d)]);

type InputProps = React.ComponentProps<"input"> & {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function Input({ className, type, value, onChange, ...props }: InputProps) {
  // Only convert if type is text or tel or number
  const displayValue =
    type === "text" || type === "tel" || type === "number"
      ? toPersianDigits(value)
      : value;

  // Intercept change to always store English digits
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Replace Persian digits with English before passing up
    const englishValue = e.target.value.replace(/[۰-۹]/g, (d) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    );
    // Create a synthetic event with English value
    const syntheticEvent = {
      ...e,
      target: { ...e.target, value: englishValue },
    };
    onChange(syntheticEvent as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground placeholder:text-sm selection:bg-primary selection:text-primary-foreground dark:bg-input border-accent flex h-12 w-full min-w-0 rounded-md border bg-transparent px-4 py-2 text-base transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      value={displayValue}
      onChange={handleChange}
      {...props}
    />
  );
}

export { Input };
