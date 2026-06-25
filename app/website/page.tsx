import {
  Palette, Sparkles, Shapes, SunMoon, Layers,
  Route, Tag, Users, ArrowDown, Smartphone,
  BookOpen, Archive, Mail,
  Plug, LineChart,
  Hammer, Copy, Rocket,
  ArrowUpRight, CalendarClock, RefreshCw,
} from "lucide-react";
import { Section } from "@/components/brand/primitives";
import { OrbBackdrop } from "@/components/brand/orb-backdrop";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Example, type ExampleKind } from "@/components/site/website-examples";

const FIGMA_URL =
  "https://www.figma.com/design/EA8lG3FTe9IM67wIknDFh1/Website-%7C-TechBBQ?node-id=1115-664&p=f&t=Uts9BoiDYdBnFZGx-0";

/* ---------- status ---------- */

const STATUS = {
  ready:    { label: "Ready",    hex: "#00c11a", note: "Built and working" },
  designed: { label: "Designed", hex: "#10c8a7", note: "Done in Figma, ready to build" },
  building: { label: "In build", hex: "#fd9d04", note: "Being developed now" },
  planned:  { label: "Planned",  hex: "#9a9a9c", note: "Scoped, not started yet" },
  decision: { label: "Decision", hex: "#ce0f2e", note: "Needs your sign-off" },
} as const;

type Status = keyof typeof STATUS;

/* ---------- data ---------- */

type Point = {
  n: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  status: Status;
  swatches?: { label: string; hex: string }[];
  example?: ExampleKind;
  wide?: boolean;
};

type Group = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  glow?: "left" | "right";
  points: Point[];
};

const GROUPS: Group[] = [
  {
    id: "brand",
    eyebrow: "01 · Brand & identity",
    title: "It resets how we look",
    description:
      "The site sets the visual standard the rest of our brand follows over time.",
    points: [
      {
        n: 1,
        icon: Palette,
        status: "designed",
        title: "Colour-coded projects",
        body: "Each initiative gets its own accent colour, so visitors know which project they're on at a glance. Life Science blue, TechBBQ orange.",
        swatches: [
          { label: "Life Science", hex: "#1E6FFF" },
          { label: "TechBBQ", hex: "#FA7000" },
        ],
      },
      {
        n: 10,
        icon: Sparkles,
        status: "planned",
        title: "Shapes the wider brand",
        body: "Big enough to set the direction for the rest of the brand. We roll the new look out in stages.",
        example: "brandset",
      },
      {
        n: 14,
        icon: Shapes,
        status: "designed",
        title: "Custom iconography",
        body: "One purpose-built icon set across the whole site. No mixed styles, no decorative clip-art.",
        example: "icons",
      },
      {
        n: 11,
        icon: SunMoon,
        status: "planned",
        title: "Light mode for the seasons",
        body: "A light theme for different seasons, which visitors can switch on or off to suit themselves.",
        example: {
          pdf: "/website-examples/light-mode.pdf",
          thumb: "/website-examples/light-mode.png",
          label: "the light mode design",
        },
      },
      {
        n: 16,
        icon: Layers,
        status: "designed",
        title: "Simplified programme styling",
        body: "We restyled the programme so it reads cleaner and scans faster.",
        example: "programme",
      },
    ],
  },
  {
    id: "nav",
    glow: "right",
    eyebrow: "02 · Navigation & ease of use",
    title: "Visitors find things faster",
    description: "Clearer structure, less hunting around.",
    points: [
      {
        n: 2,
        icon: Route,
        status: "building",
        title: "Breadcrumbs everywhere",
        body: "A breadcrumb trail on every page, so people see where they are and jump back in one click.",
        example: "breadcrumbs",
      },
      {
        n: 8,
        icon: Tag,
        status: "designed",
        title: "Labelled content blocks",
        body: "We label every content block, so visitors see what each one holds.",
        example: "labelled",
      },
      {
        n: 15,
        icon: Users,
        status: "designed",
        title: "Team split by department",
        body: 'We split "Meet the team" into department tabs, so visitors find the right person fast.',
        example: {
          pdf: "/website-examples/about-departments.pdf",
          thumb: "/website-examples/about-departments.png",
          label: "the About Us department layout",
        },
      },
      {
        n: 18,
        icon: ArrowDown,
        status: "designed",
        title: "Scroll-only 2026 programme",
        body: "The 2026 programme page scrolls one way, down. Simpler to browse, nothing to get lost in.",
        example: {
          pdf: "/website-examples/2026-program.pdf",
          thumb: "/website-examples/2026-program.png",
          label: "the 2026 programme",
        },
      },
      {
        n: 9,
        icon: Smartphone,
        status: "building",
        title: "Automatically responsive",
        body: "The same layout reflows from desktop down to phone on its own, with no separate mobile version to maintain.",
        example: "responsive",
        wide: true,
      },
    ],
  },
  {
    id: "content",
    eyebrow: "03 · Content & pages",
    title: "New homes for what we make",
    description: "The content we already produce gets a proper home.",
    points: [
      {
        n: 7,
        icon: BookOpen,
        status: "building",
        title: "Resources hub",
        body: "One destination for blog posts, interviews, reports and marketing kits.",
        example: "resources",
      },
      {
        n: 17,
        icon: Archive,
        status: "planned",
        title: "Archived projects",
        body: "A dedicated page for past and archived projects, so our track record stays visible.",
        example: "archived",
      },
      {
        n: 12,
        icon: Mail,
        status: "planned",
        title: "Simplified newsletter sign-up",
        body: "Email and name to start, then a toggle to pick which lists they join. A shorter form means more completed sign-ups.",
        example: "newsletter",
      },
    ],
  },
  {
    id: "integrations",
    glow: "left",
    eyebrow: "04 · Integrations & tracking",
    title: "Plugged into our stack",
    description: "It connects to the tools we already run, and we can measure what it does.",
    points: [
      {
        n: 3,
        icon: Plug,
        status: "planned",
        title: "API connections",
        body: "Live connections to Brella, Tito and HubSpot for now, with room to add more later.",
        example: { chips: ["Brella", "Tito", "HubSpot"] },
      },
      {
        n: 4,
        icon: LineChart,
        status: "planned",
        title: "LinkedIn & Google tracking",
        body: "Conversion and audience tracking wired in so we can see what's working.",
        example: { chips: ["LinkedIn", "Google Analytics"] },
      },
    ],
  },
];

const BUILD: Point[] = [
  {
    n: 5,
    icon: Hammer,
    status: "building",
    title: "Where we are now",
    body: "We moved through interviews, wireframing, prototyping and iterations. We are in development now, with handover and launch next.",
    example: "stages",
  },
  {
    n: 13,
    icon: Copy,
    status: "ready",
    title: "Pages are cheap to replicate",
    body: "The component library lets us assemble any new page from existing parts, with no rebuilding from scratch. That keeps the constant updating low-cost.",
  },
];

/* ---------- page ---------- */

export default function WebsitePage() {
  return (
    <>
      <PageNav />

      {/* ---------- COVER ---------- */}
      <section id="top" className="relative overflow-hidden text-surface">
        <OrbBackdrop />
        <div className="wrap relative flex min-h-[72vh] flex-col justify-center py-28">
          <p className="mb-4 text-sm font-medium text-surface/90">
            Website Roadmap · 2026 · Management briefing
          </p>
          <h1 className="max-w-[18ch] text-[clamp(2.5rem,7vw,88px)] font-medium leading-[1.0] tracking-[-0.03em]">
            The new TechBBQ website
          </h1>
          <p className="mt-7 max-w-xl text-lg text-surface/80">
            Design is locked. Below are all 18 improvements the new site brings,
            grouped into five areas, plus the one call I need from you: when we
            launch.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#launch">See the launch plan</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Back to brand guide</Link>
            </Button>
          </div>

          {/* quick stats */}
          <div className="mt-14 flex flex-wrap gap-x-12 gap-y-4">
            {[
              { v: "18", l: "Improvements" },
              { v: "5", l: "Focus areas" },
              { v: "3", l: "Live integrations" },
              { v: "~Done", l: "Visual design" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-heading text-3xl font-medium">{s.v}</p>
                <p className="mt-1 text-sm text-surface/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- HOW TO READ THIS (living roadmap) ---------- */}
      <Section
        id="approach"
        eyebrow="00 · How to read this"
        title="A living roadmap that keeps moving"
        description="The design is locked. The site itself keeps changing as we go, so nothing here is frozen."
      >
        <div className="mb-6 rounded-2xl bg-card p-7 lg:p-9">
          <span className="bg-tbbq-gradient inline-flex size-11 items-center justify-center rounded-xl text-surface">
            <RefreshCw className="size-5" />
          </span>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground">
            We locked the visual design in Figma and built the main pages. From
            here it stays a living site: we keep refining the copy and swapping
            in content while the connected tools come online.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
            Treat every item below as a moving part. Each card shows where it
            stands <em>today</em>, and we move that status as work lands. The
            component library (point 13) is what keeps this updating fast and
            low-cost.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild>
              <a href={FIGMA_URL} target="_blank" rel="noreferrer">
                Open the design in Figma <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <span className="text-xs text-muted">The full source of truth lives in Figma.</span>
          </div>
        </div>

        {/* status legend */}
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
          What the labels mean
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {(Object.keys(STATUS) as Status[]).map((k) => (
            <div key={k} className="rounded-xl bg-card p-4">
              <span className="inline-flex items-center gap-2 text-sm font-medium">
                <span className="size-2 rounded-full" style={{ background: STATUS[k].hex }} />
                {STATUS[k].label}
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{STATUS[k].note}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- FEATURE GROUPS ---------- */}
      {GROUPS.map((g) => (
        <Section
          key={g.id}
          id={g.id}
          glow={g.glow}
          eyebrow={g.eyebrow}
          title={g.title}
          description={g.description}
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {g.points.map((p) => (
              <PointCard key={p.n} {...p} />
            ))}
          </div>
        </Section>
      ))}

      {/* ---------- BUILD STATUS ---------- */}
      <Section
        id="status"
        eyebrow="05 · Build status"
        title="Where the build stands"
        description="A real, maintainable build. The component library is what lets us keep adding pages without starting over each time."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {BUILD.map((p) => (
            <PointCard key={p.n} {...p} />
          ))}
        </div>
      </Section>

      {/* ---------- LAUNCH DECISION ---------- */}
      <section id="launch" className="relative my-6 overflow-hidden text-surface">
        <OrbBackdrop fade={false} />
        <div className="wrap relative py-24 lg:py-28">
          <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-surface/90">
            <span className="inline-block size-1.5 rounded-full bg-surface" />
            06 · The decision
          </p>
          <h2 className="max-w-[20ch] text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            When do we launch?
          </h2>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
            {/* recommendation */}
            <div className="rounded-2xl bg-ink/55 p-8 backdrop-blur-sm">
              <span className="bg-tbbq-gradient inline-flex size-11 items-center justify-center rounded-xl text-surface">
                <Rocket className="size-5" />
              </span>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-surface/70">
                My recommendation
              </p>
              <p className="mt-2 text-2xl font-medium leading-snug">
                Launch <span className="text-tbbq-gradient">after the event</span>.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-surface/80">
                We need to stress-test the site before it carries real traffic.
                Going live right before the event puts our busiest, highest-stakes
                moment on a site we haven&apos;t proven yet. Launch right after instead.
                That gives us time to test it under real load and fix what breaks
                before it matters.
              </p>
            </div>

            {/* the trade-off */}
            <div className="rounded-2xl bg-ink/55 p-8 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-surface/70">
                Why not before
              </p>
              <ul className="mt-4 space-y-4">
                {[
                  ["Risk", "A bug during peak event traffic is the worst time to find one."],
                  ["Testing", "Stress-testing needs time we don't have in the run-up."],
                  ["Focus", "The team is heads-down on the event itself in those weeks."],
                ].map(([h, b]) => (
                  <li key={h} className="flex gap-3">
                    <CalendarClock className="mt-0.5 size-4 shrink-0 text-surface/60" />
                    <span>
                      <span className="block text-sm font-medium">{h}</span>
                      <span className="mt-0.5 block text-sm text-surface/70">{b}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="relative mt-10 overflow-hidden">
        <OrbBackdrop fade={false} />
        <div className="wrap relative pb-8 pt-40 lg:pt-56">
          <div className="rounded-2xl bg-ink p-8 lg:p-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-heading text-3xl font-medium">Questions on the roadmap?</h2>
                <p className="mt-3 text-sm text-muted">
                  Reach out at{" "}
                  <a href="mailto:abs@techbbq.org" className="inline-flex items-center gap-0.5 text-foreground hover:underline">
                    abs@techbbq.org <ArrowUpRight className="size-3.5" />
                  </a>
                </p>
              </div>
              <a href="#top" className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
                Back to top <ArrowUpRight className="size-3.5" />
              </a>
            </div>
            <div className="mt-12 border-t border-white/10 pt-6 text-xs text-muted">
              Website Roadmap · Internal · Updated June 2026 · This page changes as work lands
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ---------- pieces ---------- */

function StatusPill({ status }: { status: Status }) {
  const s = STATUS[status];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-card-2 px-2.5 py-1 text-[11px] font-medium text-foreground/85">
      <span className="size-1.5 rounded-full" style={{ background: s.hex }} />
      {s.label}
    </span>
  );
}

function PointCard({ n, icon: Icon, title, body, status, swatches, example, wide }: Point) {
  return (
    <div className={`rounded-2xl bg-card p-7 ${wide ? "md:col-span-2 lg:col-span-2" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="bg-tbbq-gradient inline-flex size-11 items-center justify-center rounded-xl text-surface">
          <Icon className="size-5" />
        </span>
        <div className="flex flex-col items-end gap-1.5">
          <span className="font-mono text-xs text-muted">
            {String(n).padStart(2, "0")}
          </span>
          <StatusPill status={status} />
        </div>
      </div>
      <h3 className="mt-5 text-xl font-medium">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
      {swatches && (
        <div className="mt-4 flex flex-wrap gap-3">
          {swatches.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-2 text-xs text-foreground/80">
              <span className="size-3 rounded-full" style={{ background: s.hex }} />
              {s.label}
            </span>
          ))}
        </div>
      )}
      {example && (
        <div className="mt-5">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">Example</p>
          <Example kind={example} />
        </div>
      )}
    </div>
  );
}

const NAV_LINKS = [
  ["Approach", "#approach"],
  ["Brand", "#brand"],
  ["Navigation", "#nav"],
  ["Content", "#content"],
  ["Integrations", "#integrations"],
  ["Status", "#status"],
  ["Launch", "#launch"],
];

function PageNav() {
  return (
    <div className="wrap sticky top-4 z-50">
      <nav
        aria-label="Website roadmap"
        className="flex h-[72px] items-center justify-between gap-6 rounded-lg bg-ink/45 px-4 backdrop-blur-md lg:px-6"
      >
        <a href="#top" className="flex shrink-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-white.svg" alt="TechBBQ" width={78} height={36} className="h-6 w-auto" />
          <span className="hidden text-sm font-medium text-foreground/70 xl:inline">
            Website Roadmap
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/90 transition-colors hover:bg-white/15 hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <a href={FIGMA_URL} target="_blank" rel="noreferrer">Figma</a>
          </Button>
          <Button asChild size="sm">
            <Link href="/">Brand guide</Link>
          </Button>
        </div>
      </nav>
    </div>
  );
}
