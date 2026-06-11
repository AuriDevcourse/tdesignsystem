import * as React from "react";
import { cn } from "@/lib/utils";

/* Figma: 50px tall, radius 8, fill #131313, border #D9D9D9 @ 40% */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-[50px] w-full rounded-lg border border-gray-200/40 bg-card px-4 text-sm text-foreground",
        "placeholder:text-foreground/50 outline-none transition-colors",
        "focus-visible:border-surface focus-visible:ring-2 focus-visible:ring-surface/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };
