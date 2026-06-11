import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/*
 * TechBBQ buttons — always pills.
 * Primary CTA is the LIGHT pill (#F2F2F2 on dark), per the 2026 site.
 * Sizes from Figma: 36 / 44 / 52px.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-surface/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-surface text-ink hover:bg-white active:bg-white/90",
        red: "bg-red text-surface hover:bg-red-deep active:bg-red-deep",
        outline:
          "border border-surface/40 bg-transparent text-foreground hover:border-surface hover:bg-white/5",
        "outline-subtle":
          "border border-gray-550/50 bg-transparent text-foreground hover:border-surface/40",
        ghost: "bg-transparent text-foreground hover:bg-white/10",
        dark: "bg-ink text-surface hover:bg-ink-800 active:bg-ink-900",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-13 px-6 text-base",
        icon: "size-11 p-0",
        "icon-sm": "size-8 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

/*
 * Trailing-icon chip: icons inside filled buttons sit in a translucent
 * circle (white @ 22% in Figma). <Button>Get Tickets <ButtonIconChip>…</ButtonIconChip></Button>
 */
function ButtonIconChip({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "-mr-2 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white/20 [&_svg]:size-3.5",
        className
      )}
      {...props}
    />
  );
}

export { Button, ButtonIconChip, buttonVariants };
