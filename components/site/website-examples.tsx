import {
  ChevronRight, ChevronDown, ChevronUp, Plug, ArrowUpRight, Search, Check,
} from "lucide-react";
import { ExampleImage } from "@/components/site/example-image";

/*
 * Small, on-brand previews that sit inside a point card so management can see
 * the idea, not just read it. Live markup where we can fake it convincingly;
 * an image drop-zone where Auri will supply a real screenshot.
 */
export type ExampleKind =
  | "breadcrumbs"
  | "tabs"
  | "newsletter"
  | "labelled"
  | "icons"
  | "programme"
  | "brandset"
  | "resources"
  | "archived"
  | "stages"
  | "responsive"
  | { chips: string[] }
  | { image: string; label?: string }
  | { pdf: string; thumb: string; label: string };

export function Example({ kind }: { kind: ExampleKind }) {
  if (typeof kind === "object") {
    if ("pdf" in kind) return <PdfPreview {...kind} />;
    if ("image" in kind) return <ExampleImage src={kind.image} label={kind.label} />;
    return <Chips items={kind.chips} />;
  }
  switch (kind) {
    case "breadcrumbs": return <Breadcrumbs />;
    case "tabs": return <Tabs />;
    case "newsletter": return <Newsletter />;
    case "labelled": return <Labelled />;
    case "icons": return <Icons />;
    case "programme": return <Programme />;
    case "brandset": return <BrandSet />;
    case "resources": return <Resources />;
    case "archived": return <Archived />;
    case "stages": return <Stages />;
    case "responsive": return <Responsive />;
  }
}

const FRAME = "rounded-lg bg-card-2 p-3";

function Breadcrumbs() {
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${FRAME} text-xs`}>
      <span className="text-muted">Home</span>
      <ChevronRight className="size-3 text-muted/60" />
      <span className="text-muted">Projects</span>
      <ChevronRight className="size-3 text-muted/60" />
      <span className="font-medium text-foreground">Life Science</span>
    </div>
  );
}

function Tabs() {
  return (
    <div className={`flex gap-1 ${FRAME} text-xs`}>
      <span className="bg-tbbq-gradient rounded-md px-2.5 py-1 font-medium text-surface">Marketing</span>
      <span className="px-2.5 py-1 text-muted">Tech</span>
      <span className="px-2.5 py-1 text-muted">Partnerships</span>
    </div>
  );
}

function Newsletter() {
  return (
    <div className={FRAME}>
      <p className="text-xs font-medium text-foreground">Be the First to Know</p>
      <div className="mt-2 space-y-1.5">
        <div className="rounded-md border border-border px-3 py-1.5 text-[11px] text-muted">Enter your name</div>
        <div className="flex gap-1.5">
          <div className="flex-1 rounded-md border border-border px-3 py-1.5 text-[11px] text-muted">Enter your email address</div>
          <span className="rounded-md bg-surface px-2.5 py-1.5 text-[10px] font-medium text-ink">Subscribe</span>
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted">
        <span>Personalize your updates</span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-flex size-3 items-center justify-center rounded-[3px] bg-surface text-ink">
            <Check className="size-2" strokeWidth={3} />
          </span>
          TechBBQ
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="size-3 rounded-[3px] border border-border" /> Investors
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="size-3 rounded-[3px] border border-border" /> Startups
        </span>
      </div>
    </div>
  );
}

function Labelled() {
  const blocks = [
    { l: "For Startups", c: "bg-red" },
    { l: "For VCs", c: "bg-orange" },
    { l: "Report", c: "bg-amber" },
    { l: "Interview", c: "bg-red" },
  ];
  return (
    <div className={`space-y-2 ${FRAME}`}>
      {blocks.map((b) => (
        <div key={b.l} className="rounded-md bg-background p-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card-2 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide text-muted">
            <span className={`size-1.5 rounded-full ${b.c}`} /> {b.l}
          </span>
          <div className="mt-2 h-1.5 w-3/4 rounded bg-border" />
        </div>
      ))}
    </div>
  );
}

function Icons() {
  return (
    <div className={`flex justify-center ${FRAME}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/website-examples/icons.svg"
        alt="The TechBBQ designed icon set"
        loading="lazy"
        className="max-h-72 w-auto max-w-full"
      />
    </div>
  );
}

function PdfPreview({ pdf, thumb, label }: { pdf: string; thumb: string; label: string }) {
  return (
    <a
      href={pdf}
      target="_blank"
      rel="noreferrer"
      title={`Open ${label} (PDF, opens in a new tab)`}
      className="group block rounded-lg outline-none ring-offset-2 ring-offset-card focus-visible:ring-2 focus-visible:ring-red"
    >
      <div className="relative overflow-hidden rounded-lg border border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumb}
          alt={label}
          loading="lazy"
          className="max-h-56 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2 py-1 text-[10px] font-medium text-surface backdrop-blur-sm">
          PDF <ArrowUpRight className="size-3" />
        </span>
      </div>
      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-muted transition-colors group-hover:text-foreground">
        Open {label} <ArrowUpRight className="size-3" />
      </span>
    </a>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${FRAME}`}>
      {items.map((name) => (
        <span
          key={name}
          className="inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-1 text-[11px] font-medium text-foreground/85"
        >
          <span className="size-1.5 rounded-full bg-success" />
          {name}
        </span>
      ))}
      <Plug className="size-3.5 text-muted" strokeWidth={1.5} />
    </div>
  );
}

/* #16 — the simplified event programme, as an agenda accordion */
function Programme() {
  const rows = [
    {
      t: "9:00–9:30",
      s: "Opening Panel: Welcome to the Summit",
      open: true,
      d: "How can European pension funds become key drivers of innovation?",
    },
    { t: "9:30–10:00", s: "Greenlighting Capital: What Can Policymakers Do?" },
    { t: "10:00–10:45", s: "Report Launch: Financing European Innovation" },
    { t: "11:30–12:30", s: "Lunch", plain: true },
  ];
  return (
    <div className={FRAME}>
      <p className="mb-2.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
        <span className="size-1.5 rounded-full bg-red" /> Agenda
      </p>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.t} className="py-2">
            <div className="flex items-start gap-2 text-[11px]">
              <span className="w-14 shrink-0 text-muted">{r.t}</span>
              <span className="flex-1 font-medium leading-snug text-foreground">{r.s}</span>
              {!r.plain &&
                (r.open ? (
                  <ChevronUp className="size-3 shrink-0 text-muted" />
                ) : (
                  <ChevronDown className="size-3 shrink-0 text-muted" />
                ))}
            </div>
            {r.open && r.d && (
              <p className="ml-16 mt-1 text-[10px] leading-relaxed text-muted">{r.d}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* #10 — the brand stretched across templates (social post, speaker card, quote) */
function BrandSet() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <div className="bg-tbbq-gradient flex aspect-square flex-col justify-between rounded-md p-2 text-surface">
        <span className="text-[7px] font-bold tracking-wider">TECHBBQ</span>
        <span className="text-[9px] font-medium leading-tight">The Home of Founders</span>
      </div>
      <div className="flex aspect-square flex-col justify-between rounded-md bg-background p-2">
        <span className="text-[7px] font-bold tracking-wider text-foreground">TECHBBQ</span>
        <span>
          <span className="block text-[9px] font-medium leading-tight text-foreground">Speaker</span>
          <span className="bg-tbbq-gradient mt-1 inline-block rounded px-1 py-0.5 text-[7px] text-surface">
            CEO
          </span>
        </span>
      </div>
      <div className="flex aspect-square items-end rounded-md bg-background p-2">
        <span className="text-[9px] font-medium leading-tight text-foreground">
          Meeting the right ones.
        </span>
      </div>
    </div>
  );
}

/* #7 — the resources hub: filter + search over a card grid */
function Resources() {
  const cards = [
    { dot: "bg-red", t: "Building Traction That Lasts" },
    { dot: "bg-orange", t: "What Investors Look For in 2026" },
    { dot: "bg-red", t: "How Founders Build Teams" },
  ];
  return (
    <div className={FRAME}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] text-muted">
          Resource Type <ChevronDown className="size-2.5" />
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[10px] text-muted">
          <Search className="size-2.5" /> Search
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {cards.map((c) => (
          <div key={c.t} className="flex aspect-square flex-col rounded-md bg-background p-2">
            <span className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wider text-muted">
              <span className={`size-1 rounded-full ${c.dot}`} /> Type
            </span>
            <span className="mt-1.5 text-[9px] font-medium leading-tight text-foreground">{c.t}</span>
            <span className="mt-auto text-[7px] text-muted">Mar 15, 2026</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* #17 — previous / archived projects: filter pills over a project grid */
function Archived() {
  const filters = ["All", "Summit", "Networking"];
  const projects = ["Talk BBQ", "Startup Capital", "Green Startup", "Founder Wellbeing", "Impact Series", "MedTech Connect"];
  return (
    <div className={FRAME}>
      <div className="mb-2.5 flex flex-wrap gap-1.5">
        {filters.map((f, i) => (
          <span
            key={f}
            className={
              i === 0
                ? "rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-medium text-ink"
                : "rounded-full border border-border px-2.5 py-0.5 text-[10px] text-muted"
            }
          >
            {f}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {projects.map((p) => (
          <div key={p} className="flex aspect-square flex-col rounded-md bg-background p-2">
            <span className="inline-flex items-center gap-1 text-[7px] font-semibold uppercase tracking-wider text-muted">
              <span className="size-1 rounded-full bg-red" /> Summit
            </span>
            <span className="mt-auto text-[9px] font-medium leading-tight text-foreground">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* #5 — the project's journey, horizontal, with the current phase marked */
function Stages() {
  const stages: { label: string; state: "done" | "current" | "next" }[] = [
    { label: "Interviews", state: "done" },
    { label: "Wireframing", state: "done" },
    { label: "Prototyping", state: "done" },
    { label: "Iterations", state: "done" },
    { label: "Development", state: "current" },
    { label: "Handover", state: "next" },
  ];
  return (
    <div className={FRAME}>
      <ol className="flex">
        {stages.map((s, i) => (
          <li key={s.label} className="relative flex flex-1 flex-col items-center text-center">
            {/* connector from the previous node into this one */}
            {i > 0 && (
              <span
                className={`absolute right-1/2 top-[6px] h-px w-full ${
                  stages[i - 1].state === "done" ? "bg-red/50" : "bg-border"
                }`}
              />
            )}
            <span
              className={
                s.state === "done"
                  ? "bg-tbbq-gradient relative z-10 inline-flex size-3 items-center justify-center rounded-full text-surface"
                  : s.state === "current"
                    ? "bg-tbbq-gradient relative z-10 size-3 rounded-full ring-2 ring-red/40"
                    : "relative z-10 size-3 rounded-full border border-border bg-card-2"
              }
            >
              {s.state === "done" && <Check className="size-2" strokeWidth={3} />}
            </span>
            <span
              className={`mt-1.5 px-0.5 text-[9px] leading-tight ${
                s.state === "current" ? "font-semibold text-foreground" : "text-muted"
              }`}
            >
              {s.label}
            </span>
            {s.state === "current" && (
              <span className="bg-tbbq-gradient mt-1 rounded-full px-1.5 py-0.5 text-[8px] font-medium text-surface">
                Now
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* #9 — automatic responsiveness, shown as the same layout across device widths */
function Responsive() {
  const devices = [
    { label: "1440", width: "54%", ratio: "aspect-[16/10]" },
    { label: "768", width: "24%", ratio: "aspect-[3/4]" },
    { label: "375", width: "14%", ratio: "aspect-[9/18]" },
  ];
  return (
    <div className={`flex items-end justify-center gap-3 ${FRAME}`}>
      {devices.map((d) => (
        <div key={d.label} className="flex flex-col items-center gap-1.5" style={{ width: d.width }}>
          <div className={`w-full overflow-hidden rounded-md border border-border bg-background ${d.ratio}`}>
            <div className="bg-tbbq-gradient h-2/5 w-full" />
            <div className="space-y-1 p-1.5">
              <div className="h-1 w-3/4 rounded bg-border" />
              <div className="h-1 w-1/2 rounded bg-border" />
              <div className="h-1 w-2/3 rounded bg-border" />
            </div>
          </div>
          <span className="font-mono text-[8px] text-muted">{d.label}px</span>
        </div>
      ))}
    </div>
  );
}
