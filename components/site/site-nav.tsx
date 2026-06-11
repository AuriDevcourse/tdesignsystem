"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Foundation", href: "#foundation" },
  { label: "Logo", href: "#logo" },
  { label: "Color", href: "#color" },
  { label: "Type", href: "#type" },
  { label: "Backgrounds", href: "#background" },
  { label: "Voice", href: "#voice" },
  { label: "Components", href: "#components" },
];

/*
 * Figma nav: 72px bar, radius 8, #0D0D0D @ 45% over the hero, blurred.
 * Link hover = white @ 15%, radius 8.
 */
export function SiteNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="wrap sticky top-4 z-50">
      <nav
        aria-label="Brand guide"
        className="flex h-[72px] items-center justify-between gap-6 rounded-lg bg-ink/45 px-4 backdrop-blur-md lg:px-6"
      >
        <a href="#top" aria-label="TechBBQ brand guide" className="flex shrink-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-white.svg"
            alt="TechBBQ"
            width={78}
            height={36}
            className="h-6 w-auto"
          />
          <span className="hidden text-sm font-medium text-foreground/70 xl:inline">
            Brand Guidelines
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/90 transition-colors hover:bg-white/15 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="outline" size="sm">
            <a href="#downloads">Assets</a>
          </Button>
          <Button asChild size="sm">
            <a href="/brand/techbbq-brand-kit.zip" download>
              <Download className="size-4" /> Brand Kit
            </a>
          </Button>
        </div>

        {/* mobile */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex size-10 flex-col items-center justify-center gap-1.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-surface lg:hidden"
        >
          <span className={cn("h-0.5 w-5 bg-surface transition-transform", open && "translate-y-2 rotate-45")} />
          <span className={cn("h-0.5 w-5 bg-surface transition-opacity", open && "opacity-0")} />
          <span className={cn("h-0.5 w-5 bg-surface transition-transform", open && "-translate-y-2 -rotate-45")} />
        </button>
      </nav>

      {open && (
        <div className="mt-2 rounded-lg bg-ink/90 p-3 backdrop-blur lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/90 hover:bg-white/15"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
