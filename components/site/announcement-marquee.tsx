import { ArrowUpRight } from "lucide-react";

const TEXT = "Join TechBBQ 2026 — Tickets available now";

function Item() {
  return (
    <span className="mx-7 inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] text-surface/70">
      {TEXT}
      <ArrowUpRight className="size-3.5" aria-hidden />
    </span>
  );
}

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="animate-marquee flex shrink-0 items-center whitespace-nowrap"
      aria-hidden={hidden}
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <Item key={i} />
      ))}
    </div>
  );
}

export function AnnouncementMarquee() {
  return (
    <div className="border-b border-white/5 bg-[#0a0a0a] py-2.5">
      <div className="flex w-full overflow-hidden">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}
