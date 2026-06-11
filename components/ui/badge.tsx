import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* Labels are rounded squares (8px), NOT pills — pills are reserved for buttons. */
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-lg leading-none",
  {
    variants: {
      variant: {
        red: "bg-red px-3 py-1.5 text-xs font-semibold text-surface",
        ink: "bg-ink px-3 py-1.5 text-xs font-semibold text-surface",
        outline:
          "border border-surface/40 bg-transparent px-3 py-1.5 text-xs font-semibold text-foreground",
        chip:
          "border border-gray-550/50 bg-ink px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-foreground",
      },
    },
    defaultVariants: { variant: "red" },
  }
);

export interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/*
 * Status badge — pill with a colored dot + uppercase label, e.g.
 * "APPLICATIONS ARE OPEN". Functional colors only (success / teal / red).
 */
function StatusBadge({
  tone = "success",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { tone?: "success" | "teal" | "red" }) {
  const dot = { success: "bg-success", teal: "bg-teal", red: "bg-red" }[tone];
  const ring = {
    success: "border-success/40",
    teal: "border-teal/40",
    red: "border-red/40",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border bg-ink px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] leading-none text-foreground",
        ring,
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", dot)} />
      {children}
    </span>
  );
}

/*
 * Tag — bare dot + uppercase label used on card headers, e.g. "● EXHIBIT".
 */
function Tag({
  tone = "teal",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { tone?: "success" | "teal" | "red" }) {
  const dot = { success: "bg-success", teal: "bg-teal", red: "bg-red" }[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] leading-none text-foreground",
        className
      )}
      {...props}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", dot)} />
      {children}
    </span>
  );
}

export { Badge, StatusBadge, Tag, badgeVariants };
