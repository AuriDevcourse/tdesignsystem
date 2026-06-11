"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SegmentedOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface SegmentedProps {
  options: SegmentedOption[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  "aria-label"?: string;
}

/** Segmented control — matches state=default / selected / disabled. */
export function Segmented({
  options,
  value,
  onValueChange,
  className,
  ...props
}: SegmentedProps) {
  return (
    <div
      role="tablist"
      aria-label={props["aria-label"]}
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-card-2 p-1",
        className
      )}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={selected}
            disabled={opt.disabled}
            onClick={() => onValueChange(opt.value)}
            className={cn(
              "h-9 rounded-full px-4 text-sm font-medium transition-colors outline-none",
              "focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              selected
                ? "bg-surface text-ink"
                : "text-muted hover:text-foreground",
              opt.disabled && "cursor-not-allowed opacity-40 hover:text-muted"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
