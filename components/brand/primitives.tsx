import * as React from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  description,
  center = false,
  glow,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  glow?: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-20 overflow-hidden">
      {glow && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 size-[42rem] -translate-y-1/2 rounded-full opacity-[0.13] blur-[130px]",
            glow === "right" ? "-right-48" : "-left-48"
          )}
          style={{ background: "radial-gradient(circle, #ff5600 0%, transparent 70%)" }}
        />
      )}
      <div className="wrap relative py-20 lg:py-28">
      <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
        {eyebrow && (
          <p
            className={cn(
              "mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/90",
              center && "justify-center"
            )}
          >
            <span className="inline-block size-1.5 rounded-full bg-red" />
            {eyebrow}
          </p>
        )}
        <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>
        )}
      </div>
      <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

/*
 * Color band — one full-width strip of color in a continuous stack.
 * `dark` switches to ink text for light band colors.
 */
export function ColorBand({
  name,
  hex,
  use,
  dark,
}: {
  name: string;
  hex: string;
  use?: string;
  dark?: boolean;
}) {
  return (
    <div
      className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8"
      style={{ background: hex, color: dark ? "#0d0d0d" : "#f2f2f2" }}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold">{name}</p>
        {use && <p className="mt-0.5 text-xs opacity-75">{use}</p>}
      </div>
      <p className="shrink-0 font-mono text-xs uppercase tracking-wide">{hex}</p>
    </div>
  );
}

export function Swatch({
  name,
  hex,
  className,
  border,
}: {
  name: string;
  hex: string;
  className?: string;
  border?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div
        className={cn("h-24", border && "border-b border-border", className)}
        style={className ? undefined : { background: hex }}
      />
      <div className="px-4 py-3">
        <div className="text-sm font-semibold text-foreground">{name}</div>
        <div className="font-mono text-xs uppercase text-muted">{hex}</div>
      </div>
    </div>
  );
}
