import { Flame, Users, Sparkles, ArrowUpRight, Download, FileJson, FileCode2 } from "lucide-react";
import { SiteNav } from "@/components/site/site-nav";
import { Section, ColorBand } from "@/components/brand/primitives";
import { OrbBackdrop } from "@/components/brand/orb-backdrop";
import { BackgroundCreator } from "@/components/brand/background-creator";
import { Ideas } from "@/components/brand/ideas";
import { ComponentShowcase } from "@/components/brand/showcase";
import { Voice } from "@/components/brand/voice";
import { EventKit } from "@/components/brand/event-kit";
import { Iconography } from "@/components/brand/iconography";
import { Button } from "@/components/ui/button";

/* ---------- data ---------- */

const BRAND_COLORS = [
  { name: "spark", hex: "#FD9D04", use: "Highlight · the first spark of an idea.", dark: true },
  { name: "ignite", hex: "#FA7000", use: "Gradient start · ideas catching fire.", dark: true },
  { name: "ember", hex: "#D74A01", use: "Deep warm accent · the steady burn." },
  { name: "launch", hex: "#FF2600", use: "Gradient mid-tone · full thrust." },
  { name: "founder-red", hex: "#CE0F2E", use: "Primary · CTAs, accents, focus rings." },
  { name: "grit", hex: "#5E101A", use: "Pressed / hover on red · heads-down work." },
];

const NEUTRALS = [
  { name: "spotlight", hex: "#F2F2F2", use: "Primary text · the story on stage.", dark: true },
  { name: "advisor", hex: "#9A9A9C", use: "Secondary text (white @ 55%) · the supporting voice.", dark: true },
  { name: "runway", hex: "#2A2A2A", use: "Subtle hairlines." },
  { name: "stage", hex: "#191919", use: "Raised / hover surfaces." },
  { name: "backstage", hex: "#131313", use: "Panels, cards. No borders." },
  { name: "garage", hex: "#0D0D0D", use: "Page base · where it all starts." },
];


const PRINCIPLES = [
  { icon: Flame, title: "Bold & warm", body: "Confident type, a fiery gradient, high contrast. The brand should feel alive, not corporate." },
  { icon: Users, title: "Community-first", body: "People over product. Copy is direct and human; the design makes room for faces and stories." },
  { icon: Sparkles, title: "Forward-looking", body: "Nordic optimism about technology. Clean and modern, a little experimental, never gimmicky." },
];

const TYPE_SCALE = [
  { label: "Display · Onest Medium · 104px", cls: "text-[clamp(2.5rem,7vw,104px)] font-medium leading-[1.0]" },
  { label: "H1 · Onest Medium · 56px", cls: "text-[clamp(2rem,5vw,56px)] font-medium leading-[1.05]" },
  { label: "H2 · Onest Medium · 40px", cls: "text-[clamp(1.75rem,4vw,40px)] font-medium leading-tight" },
  { label: "H3 · Onest Medium · 24px", cls: "text-2xl font-medium" },
];

export default function Home() {
  return (
    <>
      <SiteNav />

      {/* ---------- COVER ---------- */}
      <section id="top" className="relative overflow-hidden text-surface">
        <OrbBackdrop />
        <div className="wrap relative flex min-h-[78vh] flex-col justify-center py-28">
          <p className="mb-4 text-sm font-medium text-surface/90">
            Brand Guidelines · 2026 · Copenhagen
          </p>
          <h1 className="max-w-[16ch] text-[clamp(2.75rem,8vw,96px)] font-medium leading-[1.0] tracking-[-0.03em]">
            The Home of Founders, Builders, and Bold Ideas
          </h1>
          <p className="mt-7 max-w-xl text-lg text-surface/80">
            The colors, type, gradient and components that make every screen
            read as TechBBQ.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="/brand/techbbq-brand-kit.zip" download>
                Download Brand Kit
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#foundation">Explore the System</a>
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- FOUNDATION ---------- */}
      <Section
        id="foundation"
        eyebrow="Foundation"
        title="What TechBBQ is"
        description="Everything in this guide exists to express one idea consistently. Start here before touching any asset."
      >
        {/* the story — why fire, warmth and gathering run through everything */}
        <div className="mb-5 rounded-2xl bg-card p-7 lg:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">The story</p>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-foreground">
            TechBBQ started out as a small BBQ gathering for tech enthusiasts
            and entrepreneurs back in 2013, in a park in Copenhagen. It has
            since grown into the largest and most hyggelig event of its kind in
            Scandinavia: an annual summit that connects tech and hygge, where
            startups, investors, thought leaders and community players meet in
            a cozy, vibrant atmosphere, topped off with a good old-fashioned
            BBQ.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
            That origin is why the brand looks the way it does: the fire
            gradient, the warmth, the gathering. Every asset should feel like
            an invitation to the bonfire.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-card p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Mission</p>
            <p className="mt-3 text-lg leading-snug text-foreground">
              Joining efforts for Entrepreneurship.
            </p>
          </div>
          <div className="rounded-2xl bg-card p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Vision</p>
            <p className="mt-3 text-lg leading-snug text-foreground">
              The Nordic startup ecosystem as a catalyst for innovation,
              venture and technology.
            </p>
          </div>
          <div className="rounded-2xl bg-card p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Promise</p>
            <p className="mt-3 text-lg leading-snug text-foreground">
              The Home of Founders, Builders, and Bold Ideas. Scandinavia&apos;s
              leading startup and innovation summit, every year in Copenhagen.
            </p>
          </div>
          <div className="rounded-2xl bg-card p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Audience</p>
            <p className="mt-3 text-lg leading-snug text-foreground">
              Founders, investors, builders, media and partners. One ecosystem
              that runs all year and peaks for two days in August.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------- PRINCIPLES ---------- */}
      <Section
        eyebrow="The brand"
        title="What TechBBQ feels like"
        description="Three principles behind every design decision."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="rounded-2xl bg-card p-7">
              <span className="bg-tbbq-gradient inline-flex size-11 items-center justify-center rounded-xl text-surface">
                <p.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-medium">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- LOGO ---------- */}
      <Section
        id="logo"
        eyebrow="Logo"
        title="The wordmark"
        description="The stencil wordmark anchors the identity. Four color versions plus an icon-only mark. Keep clear space of at least the cap-height on every side."
      >
        {/* primary lockups */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { src: "/brand/logo-white.svg", label: "White · on dark", bg: "bg-card" },
            { src: "/brand/logo-red.svg", label: "Red · on light", bg: "bg-surface" },
            { src: "/brand/logo-black.svg", label: "Black · on light", bg: "bg-surface" },
            { src: "/brand/logo-gradient.svg", label: "Gradient · accent", bg: "bg-card" },
          ].map((l) => (
            <div key={l.label} className={`flex h-40 items-center justify-center rounded-2xl border border-border ${l.bg}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={`TechBBQ logo, ${l.label}`} className="h-9 w-auto" />
            </div>
          ))}
        </div>

        {/* icon mark + clear space */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-medium text-muted">Icon mark (avatar, favicon, app)</p>
            <div className="flex gap-4">
              {[
                { src: "/brand/icon-white.svg", bg: "bg-card" },
                { src: "/brand/icon-red.svg", bg: "bg-surface" },
                { src: "/brand/icon-gradient.svg", bg: "bg-card" },
              ].map((i, k) => (
                <div key={k} className={`flex size-24 items-center justify-center rounded-2xl border border-border ${i.bg}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.src} alt="TechBBQ icon" className="size-10" />
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-card p-5">
              <p className="text-sm font-medium text-foreground">Do</p>
              <p className="mt-1 text-sm text-muted">White on dark, red/black on light. Keep proportions locked, give it clear space.</p>
            </div>
            <div className="rounded-xl bg-card p-5">
              <p className="text-sm font-medium text-red">Don&apos;t</p>
              <p className="mt-1 text-sm text-muted">Don&apos;t stretch, recolor outside brand, rotate, or place on low-contrast backgrounds.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- COLOR ---------- */}
      <Section
        id="color"
        glow="right"
        eyebrow="Color"
        title="Palette"
        description="Red is the signature. A warm gradient extends it, and neutrals carry the dark UI."
      >
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* brand strip: one color after another */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">Brand</h3>
            <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
              {BRAND_COLORS.map((c) => (
                <ColorBand key={c.name} {...c} />
              ))}
            </div>

            <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">
              Signature gradient
            </h3>
            <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
              <div className="bg-tbbq-gradient flex h-32 items-end justify-between gap-4 px-6 py-5 text-surface sm:px-8">
                <p className="text-sm font-semibold">tbbq-gradient</p>
                <p className="font-mono text-xs uppercase tracking-wide">#FA7000 · #FF2600 · #CE0F2E · 120°</p>
              </div>
            </div>
          </div>

          {/* neutrals + functional strips */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">Neutrals</h3>
            <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
              {NEUTRALS.map((c) => (
                <ColorBand key={c.name} {...c} />
              ))}
            </div>

            <p className="mt-3 text-sm text-muted">
              That is the whole palette: warm brand colors plus dark neutrals.
              Tiny green/teal status dots exist in product UI, but they are not
              brand colors; the brand stays red-orange.
            </p>
          </div>
        </div>

        {/* values */}
        <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">Values</h3>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-card text-xs uppercase tracking-wider text-muted">
              <tr>
                <th className="p-4 font-semibold">Token</th>
                <th className="p-4 font-semibold">HEX</th>
                <th className="p-4 font-semibold">RGB</th>
                <th className="p-4 font-semibold">CMYK</th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs">
              {[
                { n: "founder-red", hex: "#CE0F2E", rgb: "206 15 46", cmyk: "0 93 78 19" },
                { n: "ignite", hex: "#FA7000", rgb: "250 112 0", cmyk: "0 55 100 2" },
                { n: "garage", hex: "#0D0D0D", rgb: "13 13 13", cmyk: "0 0 0 95" },
                { n: "spotlight", hex: "#F2F2F2", rgb: "242 242 242", cmyk: "0 0 0 5" },
              ].map((r) => (
                <tr key={r.n} className="border-t border-border">
                  <td className="p-4 font-sans font-medium">{r.n}</td>
                  <td className="p-4 uppercase">{r.hex}</td>
                  <td className="p-4">{r.rgb}</td>
                  <td className="p-4">{r.cmyk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">
          Full values (incl. Pantone for print) ship in{" "}
          <code className="rounded bg-card px-1.5 py-0.5 text-xs">tokens.json</code>. Confirm Pantone with your print vendor before production.
        </p>

        {/* accessibility */}
        <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">Accessibility (WCAG 2.2 AA)</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "White on red", fg: "#F2F2F2", bg: "#CE0F2E", ratio: "4.9:1", pass: true },
            { label: "White on ink", fg: "#F2F2F2", bg: "#0D0D0D", ratio: "18:1", pass: true },
            { label: "Muted on bg", fg: "#9A9A9C", bg: "#0D0D0D", ratio: "6.2:1", pass: true },
            { label: "Red on ink", fg: "#CE0F2E", bg: "#0D0D0D", ratio: "3.1:1", pass: false },
          ].map((p) => (
            <div key={p.label} className="overflow-hidden rounded-xl border border-border">
              <div className="flex h-20 items-center justify-center text-lg font-medium" style={{ background: p.bg, color: p.fg }}>
                Aa
              </div>
              <div className="bg-card p-3">
                <p className="text-xs font-medium">{p.label}</p>
                <p className={`mt-0.5 text-xs ${p.pass ? "text-foreground" : "text-red"}`}>
                  {p.ratio} · {p.pass ? "Pass" : "Large text only"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- TYPOGRAPHY ---------- */}
      <Section
        id="type"
        eyebrow="Typography"
        title="Onest & Inter"
        description="Onest carries display and headings, set in Medium for a confident, open feel. Inter handles body and UI."
      >
        <div className="space-y-7 rounded-2xl bg-card p-8">
          {TYPE_SCALE.map((t) => (
            <div key={t.label}>
              <p className="mb-1 font-mono text-xs text-muted">{t.label}</p>
              <p className={`${t.cls} tracking-[-0.02em]`}>The home of bold ideas</p>
            </div>
          ))}
          <div className="border-t border-border pt-6">
            <p className="mb-1 font-mono text-xs text-muted">Body · Inter Regular · 16px</p>
            <p className="max-w-2xl text-base leading-relaxed text-surface/85">
              Body copy is set in Inter for readability. Every August, founders,
              investors and builders gather in Copenhagen for two days of talks,
              demos and new connections.
            </p>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-muted">Label · Inter Medium · uppercase</p>
            <p className="text-sm font-medium uppercase tracking-[0.12em] text-muted">
              August 26-27 · Bella Center Copenhagen
            </p>
          </div>
        </div>
      </Section>

      {/* ---------- LAYOUT & GRID ---------- */}
      <Section
        id="layout"
        eyebrow="Layout"
        title="Grid & spacing"
        description="Designed at 1440, built mobile-first from 360. Content hugs the edges in a ~90% container; sections stack full-width on the dark base."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl bg-card p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Container</p>
            <div className="mt-4 rounded-lg border border-dashed border-gray-550/50 p-2">
              <div className="rounded-md bg-card-2 px-4 py-6 text-center text-xs text-muted">
                ~90% width · clamp(20px, 5vw, 80px) gutters · max 2200px
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              One container for everything. Cards sit flat on the background
              with no borders; depth comes from surface steps
              (#0D0D0D · #131313 · #191919), not strokes or shadows.
            </p>
          </div>
          <div className="rounded-2xl bg-card p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Radius scale</p>
            <div className="mt-4 flex flex-wrap items-end gap-4">
              {[
                { r: "4px", cls: "rounded-sm", use: "inner media" },
                { r: "8px", cls: "rounded-lg", use: "nav, inputs" },
                { r: "12px", cls: "rounded-xl", use: "cards" },
                { r: "14px", cls: "rounded-[14px]", use: "large cards" },
                { r: "pill", cls: "rounded-full", use: "buttons, badges" },
              ].map((x) => (
                <div key={x.r} className="text-center">
                  <div className={`size-16 bg-card-2 ${x.cls} mx-auto border border-gray-550/40`} />
                  <p className="mt-2 font-mono text-xs text-foreground">{x.r}</p>
                  <p className="text-[11px] text-muted">{x.use}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Hairlines, when needed, are 1.5px at 40% white: outline pills,
              inputs and icon buttons, never around content cards.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------- STATEMENT BAND ---------- */}
      <section className="relative my-6 overflow-hidden text-surface">
        <OrbBackdrop />
        <div className="wrap relative py-24 text-center lg:py-32">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-surface/85">
            The promise
          </p>
          <p className="mx-auto max-w-4xl font-heading text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            The home of founders, builders, and bold ideas.
          </p>
        </div>
      </section>

      {/* ---------- VOICE & TONE ---------- */}
      <Section
        id="voice"
        glow="left"
        eyebrow="Voice & tone"
        title="How we sound"
        description="Warm, energetic, confident and community-first. Human and ecosystem-focused, never generic marketing."
      >
        <Voice />
      </Section>

      {/* ---------- BACKGROUNDS ---------- */}
      <Section
        id="background"
        eyebrow="Backgrounds"
        title="The gradient backgrounds"
        description="Official background set: glowing orbs over near-black, in every format. Bold versions carry heroes and covers; subtle versions sit behind content. All of them ship in the brand kit."
      >
        {/* formats */}
        <div className="grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-4">
          <div className="col-span-2 row-span-1">
            <div className="overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/backgrounds/bg-landscape-1.jpg" alt="Landscape background, bold" className="aspect-[1200/627] w-full object-cover" />
            </div>
            <p className="mt-2 text-xs text-muted">Landscape · 1200×627 · bold</p>
          </div>
          <div>
            <div className="overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/backgrounds/bg-square-1.jpg" alt="Square background, bold" className="aspect-square w-full object-cover" />
            </div>
            <p className="mt-2 text-xs text-muted">Square · 1080×1080</p>
          </div>
          <div className="row-span-2">
            <div className="overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/backgrounds/bg-portrait-1.jpg" alt="Portrait background, bold" className="aspect-[1080/1350] w-full object-cover" />
            </div>
            <p className="mt-2 text-xs text-muted">Portrait · 1080×1350</p>
          </div>
          <div className="col-span-2">
            <div className="overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/backgrounds/bg-landscape-3.jpg" alt="Landscape background, subtle" className="aspect-[1200/627] w-full object-cover" />
            </div>
            <p className="mt-2 text-xs text-muted">Landscape · subtle corner glow, for content-heavy surfaces</p>
          </div>
          <div>
            <div className="overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/backgrounds/bg-square-2.jpg" alt="Square background on deep red" className="aspect-square w-full object-cover" />
            </div>
            <p className="mt-2 text-xs text-muted">Square · deep-red base</p>
          </div>
        </div>

        {/* gradient elements */}
        <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">Gradient elements</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { src: "/brand/backgrounds/element-orbs.png", label: "Orbs · two glowing spheres" },
            { src: "/brand/backgrounds/element-flow.png", label: "Flow · soft organic blob" },
          ].map((e) => (
            <div key={e.label}>
              <div className="overflow-hidden rounded-xl bg-background">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.src} alt={e.label} className="aspect-[2/1] w-full object-cover" />
              </div>
              <p className="mt-2 text-xs text-muted">{e.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-sm text-muted">
          Place the loose elements behind content for a soft warm glow; crop them
          off-edge, never center them like a logo.
        </p>

        {/* live animated version — two big separate boxes */}
        <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">In motion</h3>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl text-surface">
              <OrbBackdrop fade={false} />
              <div className="relative flex h-full items-end p-7">
                <p className="font-mono text-xs text-surface/70">
                  animated orbs · bold · #FA7000 19% · #CE0F2E 70% · 16s / 22s drift
                </p>
              </div>
            </div>
            <p className="mt-2 text-xs text-muted">Bold · heroes, covers, footers. The orbs drift and melt together where they overlap.</p>
          </div>
          <div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl text-surface">
              <OrbBackdrop subtle fade={false} />
              <div className="relative flex h-full items-end p-7">
                <p className="font-mono text-xs text-surface/70">
                  animated orbs · subtle corner glow
                </p>
              </div>
            </div>
            <p className="mt-2 text-xs text-muted">Subtle · a dim corner glow behind content-heavy surfaces.</p>
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-muted">
          The web version of these backgrounds is built live in CSS: two blurred
          orbs with the exact brand gradient drift slowly and melt together
          where they overlap, just like the static set. Motion stops
          automatically for visitors who prefer reduced motion.
        </p>

        {/* background creator */}
        <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">Create your own</h3>
        <BackgroundCreator />
        <p className="mt-4 max-w-2xl text-sm text-muted">
          Generate a unique on-brand background: shuffle the orbs until you like
          the composition, pause the drift at the right moment, and save the
          exact frame as a JPG.
        </p>
      </Section>

      {/* ---------- ICONOGRAPHY ---------- */}
      <Section
        id="icons"
        eyebrow="Iconography"
        title="Icons"
        description="One set, Lucide, at a thin 1.5px stroke in four sizes. Clean and functional, never decorative or mixed with emoji."
      >
        <Iconography />
      </Section>

      {/* ---------- IMAGERY ---------- */}
      <Section
        id="photography"
        eyebrow="Imagery"
        title="Photography"
        description="Real people in real moments: the crowd, the conversations, the venue. Candid and warm, never staged or stock. These ship in the brand kit."
      >
        <div className="grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-4">
          {/* 10 photos fill a 4×3 bento exactly: one tall, one wide */}
          {[
            { n: 1 }, { n: 2 }, { n: 3 }, { n: 4 },
            { n: 5, cls: "row-span-2" }, { n: 6 }, { n: 7 }, { n: 8 },
            { n: 9, cls: "col-span-2" }, { n: 10 },
          ].map((p) => (
            <div
              key={p.n}
              className={`overflow-hidden rounded-xl ${p.cls ?? ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/brand/photos/photo-${p.n}.jpg`}
                alt={`TechBBQ event photography ${p.n}`}
                className={`size-full object-cover ${p.cls ? "" : "aspect-[4/3]"}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { t: "Candid, not staged", b: "Catch the moment: laughter, focus, handshakes. No posed line-ups, no stock." },
            { t: "People first", b: "Faces and interactions over empty rooms and architecture. The community is the brand." },
            { t: "Warm light", b: "Natural, warm tones that sit comfortably next to the gradient. B/W only for speaker cards." },
          ].map((c) => (
            <div key={c.t} className="rounded-xl bg-card p-5">
              <p className="text-sm font-medium">{c.t}</p>
              <p className="mt-1 text-sm text-muted">{c.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- COMPONENTS ---------- */}
      <Section
        id="components"
        glow="right"
        eyebrow="Library"
        title="Components"
        description="Every component is built from the tokens above: accessible, keyboard-operable, ready to drop into a Next.js project."
      >
        <ComponentShowcase />
      </Section>

      {/* ---------- EVENT KIT ---------- */}
      <Section
        id="event"
        glow="left"
        eyebrow="On the ground"
        title="Event kit"
        description="TechBBQ lives in a venue, on stage and on a lanyard. These rules keep the brand consistent across every physical touchpoint."
      >
        <EventKit />
      </Section>

      {/* ---------- 2026 THEME ---------- */}
      <Section
        id="theme"
        eyebrow="2026 Theme"
        title="Emerging from Agency"
        description="Each season has a theme that layers on top of the core brand. It never replaces the logo. 2026 is 'Emerging from Agency': an oversized, blurred typographic motif in a mixed-weight lockup. The theme changes every year, so swap these assets each season."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex h-52 items-center justify-center rounded-2xl bg-card p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/theme/emerging-white.svg" alt="Emerging from Agency theme lockup, white" className="max-h-28 w-auto" />
          </div>
          <div className="flex h-52 items-center justify-center rounded-2xl bg-surface p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/theme/emerging-black.svg" alt="Emerging from Agency theme lockup, black" className="max-h-28 w-auto" />
          </div>
        </div>
      </Section>

      {/* ---------- DOWNLOADS ---------- */}
      <Section
        id="downloads"
        eyebrow="Assets"
        title="Download"
        description="Grab the brand files. Pull from here so you never ship an outdated logo."
      >
        {/* download everything */}
        <a
          href="/brand/techbbq-brand-kit.zip"
          download
          className="group mb-5 flex items-center justify-between gap-4 rounded-2xl border border-red/40 bg-tbbq-gradient p-6 text-surface transition-opacity hover:opacity-90"
        >
          <span>
            <span className="block text-lg font-medium">Download the full brand kit</span>
            <span className="mt-0.5 block text-sm text-surface/80">
              Every logo (SVG + PNG), the 2026 theme, all backgrounds, icons, 10 event photos and dev tokens in one ZIP
            </span>
          </span>
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-surface/15">
            <Download className="size-5" />
          </span>
        </a>

        <h3 className="mb-4 mt-2 text-sm font-semibold uppercase tracking-wider text-muted">Logos</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Wordmark · White", base: "/brand/logo-white", note: "On dark backgrounds", png: true, thumbBg: "bg-card-2" },
            { label: "Wordmark · Red", base: "/brand/logo-red", note: "On light backgrounds", png: true, thumbBg: "bg-surface" },
            { label: "Wordmark · Gradient", base: "/brand/logo-gradient", note: "Accent / hero use", png: true, thumbBg: "bg-card-2" },
            { label: "Wordmark · Black", base: "/brand/logo-black", note: "Mono, light backgrounds", png: false, thumbBg: "bg-surface" },
            { label: "Icon · White", base: "/brand/icon-white", note: "Avatar, favicon, app icon", png: true, thumbBg: "bg-card-2" },
            { label: "Icon · Red", base: "/brand/icon-red", note: "Light surfaces", png: true, thumbBg: "bg-surface" },
            { label: "Icon · Gradient", base: "/brand/icon-gradient", note: "Accent use", png: true, thumbBg: "bg-card-2" },
          ].map((d) => (
            <div
              key={d.label}
              className="flex items-center justify-between gap-4 rounded-xl bg-card p-5"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${d.thumbBg}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${d.base}.svg`} alt="" className="max-h-5 max-w-9" loading="lazy" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{d.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{d.note}</span>
                </span>
              </span>
              <span className="flex shrink-0 gap-2">
                <a
                  href={`${d.base}.svg`}
                  download
                  className="rounded-full border border-surface/40 px-3 py-1.5 text-xs font-medium transition-colors hover:border-surface hover:bg-white/5"
                >
                  SVG
                </a>
                {d.png && (
                  <a
                    href={`${d.base}.png`}
                    download
                    className="rounded-full border border-gray-550/50 px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-surface/40 hover:text-foreground"
                  >
                    PNG
                  </a>
                )}
              </span>
            </div>
          ))}
        </div>

        <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">Backgrounds &amp; theme</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Background · Landscape (JPG)", href: "/brand/backgrounds/bg-landscape-1.jpg", note: "1200×627 · bold, 4 variants in the kit", cover: true },
            { label: "Background · Square (JPG)", href: "/brand/backgrounds/bg-square-1.jpg", note: "1080×1080 · bold, 4 variants in the kit", cover: true },
            { label: "Background · Portrait (JPG)", href: "/brand/backgrounds/bg-portrait-1.jpg", note: "1080×1350 · bold, 4 variants in the kit", cover: true },
            { label: "Gradient element · Orbs (PNG)", href: "/brand/backgrounds/element-orbs.png", note: "Loose glow element", cover: true },
            { label: "Gradient element · Flow (PNG)", href: "/brand/backgrounds/element-flow.png", note: "Loose glow element", cover: true },
            { label: "2026 Theme · White (SVG)", href: "/brand/theme/emerging-white.svg", note: "Emerging from Agency lockup", thumbBg: "bg-card-2" },
            { label: "2026 Theme · Black (SVG)", href: "/brand/theme/emerging-black.svg", note: "For light backgrounds", thumbBg: "bg-surface" },
            { label: "Icon set (SVG)", href: "/brand/icons.svg", note: "Brand UI icon sheet", thumbBg: "bg-card-2" },
            { label: "Line element (PNG)", href: "/brand/lines.png", note: "Decorative brand graphic", thumbBg: "bg-card-2" },
          ].map((d) => (
            <a
              key={d.label}
              href={d.href}
              download
              className="group flex items-center justify-between gap-4 rounded-xl bg-card p-5 transition-colors hover:bg-card-2"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg ${d.cover ? "" : d.thumbBg}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={d.href}
                    alt=""
                    className={d.cover ? "size-full object-cover" : "max-h-6 max-w-9"}
                    loading="lazy"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{d.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{d.note}</span>
                </span>
              </span>
              <Download className="size-4 shrink-0 text-muted transition-colors group-hover:text-surface" />
            </a>
          ))}
        </div>

        <h3 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wider text-muted">For developers</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Design tokens (JSON)", href: "/brand/tokens.json", note: "Every color, radius and font value in this guide, machine-readable", icon: FileJson },
            { label: "Theme (CSS)", href: "/brand/theme.css", note: "Tailwind v4 @theme block; drop into any project to start on-brand", icon: FileCode2 },
          ].map((d) => (
            <a
              key={d.label}
              href={d.href}
              download
              className="group flex items-center justify-between gap-4 rounded-xl bg-card p-5 transition-colors hover:bg-card-2"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-card-2">
                  <d.icon className="size-5 text-muted" strokeWidth={1.5} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{d.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{d.note}</span>
                </span>
              </span>
              <Download className="size-4 shrink-0 text-muted transition-colors group-hover:text-surface" />
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Fonts: Onest &amp; Inter (Google Fonts). The 10 event photos ship inside
          the brand kit ZIP at web resolution.
        </p>
      </Section>

      {/* ---------- IDEAS / COMMENTS (internal) ---------- */}
      <Section
        id="ideas"
        eyebrow="Internal"
        title="Ideas & comments"
        description="Spotted something off, or have an idea for the guide? Leave it here; every note lands in ideas.md in the repo so it actually gets picked up."
      >
        <Ideas />
      </Section>

      {/* ---------- FOOTER (site pattern: gradient backdrop + ink panel) ---------- */}
      <footer className="relative mt-10 overflow-hidden">
        <OrbBackdrop fade={false} />
        <div className="wrap relative pb-8 pt-40 lg:pt-56">
          <div className="rounded-2xl bg-ink p-8 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
              <div>
                <h2 className="font-heading text-3xl font-medium">Questions about the brand?</h2>
                <p className="mt-3 text-sm text-muted">
                  Reach out at{" "}
                  <a href="mailto:info@techbbq.org" className="inline-flex items-center gap-0.5 text-foreground hover:underline">
                    info@techbbq.org <ArrowUpRight className="size-3.5" />
                  </a>
                </p>
                <div className="mt-6">
                  <Button asChild size="sm">
                    <a href="/brand/techbbq-brand-kit.zip" download>Download Brand Kit</a>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                {[
                  {
                    title: "Guide",
                    links: [
                      ["Foundation", "#foundation"],
                      ["Logo", "#logo"],
                      ["Color", "#color"],
                      ["Typography", "#type"],
                      ["Voice", "#voice"],
                    ],
                  },
                  {
                    title: "System",
                    links: [
                      ["Components", "#components"],
                      ["Backgrounds", "#background"],
                      ["Iconography", "#icons"],
                      ["Event kit", "#event"],
                      ["2026 Theme", "#theme"],
                    ],
                  },
                  {
                    title: "Assets",
                    links: [
                      ["Downloads", "#downloads"],
                      ["Logo files", "#downloads"],
                      ["Dev tokens", "/brand/tokens.json"],
                      ["theme.css", "/brand/theme.css"],
                    ],
                  },
                  {
                    title: "TechBBQ",
                    links: [
                      ["techbbq.dk", "https://techbbq.dk"],
                      ["LinkedIn", "https://www.linkedin.com/company/techbbq"],
                      ["Instagram", "https://www.instagram.com/techbbq"],
                      ["YouTube", "https://www.youtube.com/@TechBBQdk"],
                    ],
                  },
                ].map((col) => (
                  <div key={col.title}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {col.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {col.links.map(([label, href]) => (
                        <li key={label}>
                          <a
                            href={href}
                            className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                          >
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
              <span>Copyright © 2026 · TechBBQ · Copenhagen</span>
              <span>Brand Guidelines · v2 · Updated June 2026</span>
              <a href="#top" className="inline-flex items-center gap-1 hover:text-foreground">
                Back to top <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
