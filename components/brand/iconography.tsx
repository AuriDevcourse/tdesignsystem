import {
  Rocket, Users, Eye, Target, Calendar, Search, Plus, X,
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ArrowUpRight, ArrowRight,
  Check, Play, Menu, CookingPot, Handshake, Mic, MapPin, Clock, Ticket,
  Globe, Mail, Download, Coins, WandSparkles, Blend,
} from "lucide-react";

/* The icons TechBBQ actually uses: the Figma sheet set (rocket, users, blend,
   coins, wand, eye, target, pot, calendar, chevrons, plus, x, search, arrows,
   play, linkedin) plus the everyday event/UI set. */
const ICONS = [
  Rocket, Users, Blend, Coins, WandSparkles, Eye, Target, CookingPot,
  Calendar, Clock, Handshake, Mic, MapPin, Ticket, Globe, Mail, Download,
  Search, Plus, X, Check, Play, Menu, ChevronDown, ChevronUp,
  ChevronLeft, ChevronRight, ArrowUpRight, ArrowRight,
];

/* Sizes from the Figma icon sheet: 44 (nav/menu) · 32 (feature) · 16 (UI) · 12 (inline). */
const SIZES = [
  { px: 44, use: "Menu, hero controls" },
  { px: 32, use: "Feature icons" },
  { px: 16, use: "UI, buttons" },
  { px: 12, use: "Inline, chips" },
];

export function Iconography() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-5">
        <div className="rounded-2xl bg-card p-6">
          <div className="grid grid-cols-5 gap-3 sm:grid-cols-8">
            {ICONS.map((Icon, i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-xl border border-border bg-background text-foreground"
              >
                <Icon className="size-5" strokeWidth={1.5} aria-hidden />
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-8 rounded-2xl bg-card p-6">
          {SIZES.map((s) => (
            <div key={s.px} className="text-center">
              <Rocket
                aria-hidden
                strokeWidth={1.5}
                style={{ width: s.px, height: s.px }}
                className="mx-auto text-foreground"
              />
              <p className="mt-2 font-mono text-xs text-muted">{s.px}px</p>
              <p className="text-[11px] text-muted">{s.use}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3 text-sm text-muted">
        <p>
          <span className="font-medium text-foreground">Library:</span> Lucide. One
          set, never mixed with other icon packs or emoji.
        </p>
        <p>
          <span className="font-medium text-foreground">Style:</span> thin 1.5px
          stroke, rounded joins, 24px grid. Four sizes: 44 / 32 / 16 / 12.
        </p>
        <p>
          <span className="font-medium text-foreground">Color:</span> inherit text
          color; red only for emphasis or directional cues.
        </p>
        <p>
          <span className="font-medium text-foreground">Accessibility:</span> every
          icon-only button needs an <code className="rounded bg-card-2 px-1 py-0.5 text-xs">aria-label</code>;
          decorative icons get <code className="rounded bg-card-2 px-1 py-0.5 text-xs">aria-hidden</code>.
        </p>
      </div>
    </div>
  );
}
