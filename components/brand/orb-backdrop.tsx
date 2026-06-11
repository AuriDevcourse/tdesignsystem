import { cn } from "@/lib/utils";

/**
 * Animated version of the official gradient backgrounds.
 * Two blurred #FA7000 -> #CE0F2E orbs (exact stops from the brand SVGs)
 * drift on near-black and melt together where they overlap.
 *
 * `subtle` moves a dimmer pair into the corner for content surfaces.
 * `fade` blends the bottom into the page background.
 * CSS-only; prefers-reduced-motion freezes it via the global rule.
 */
export function OrbBackdrop({
  subtle = false,
  fade = true,
  className,
}: {
  subtle?: boolean;
  fade?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("orbs", subtle && "orbs--subtle", className)} aria-hidden>
      <span className="orbs__orb orbs__orb--a" />
      <span className="orbs__orb orbs__orb--b" />
      {fade && (
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-background" />
      )}
    </div>
  );
}
