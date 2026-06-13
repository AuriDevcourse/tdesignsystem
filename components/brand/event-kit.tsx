import { MapPin, Check, QrCode } from "lucide-react";

/*
 * Built from the real 2026 assets:
 * - Ticket front: Prints/Ticket_Front_Side_2026_105x148mm.pdf
 * - Ticket back: Prints/Ticket_Back_Side_2026_105x148mm.pdf (Brella app, QR, checklist, wifi)
 * - Roll-ups: 2025 "80x200cm Events" banners, restyled to the 2026 colors + Onest
 * - Partner grid: the marketing-kit Grid (dark tiles, white mono logos, gradient highlight)
 */

function Tile({
  label,
  span,
  children,
}: {
  label: string;
  span?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-2xl bg-card p-6 ${span ? "lg:col-span-2" : ""}`}>
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      {children}
    </div>
  );
}

/* ---------- Roll-up banner (80×200) ---------- */
function Rollup({
  day,
  room,
  slots,
}: {
  day: number;
  room: number;
  slots: { time: string; title: string }[];
}) {
  return (
    <div className="relative aspect-[2/5] w-full overflow-hidden rounded-xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/backgrounds/bg-portrait-1.jpg"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="relative flex h-full flex-col gap-3 p-3 text-surface">
        {/* header card */}
        <div className="flex items-center justify-between gap-2 rounded-lg bg-black/75 p-3.5">
          <div>
            <p className="font-heading text-base font-medium leading-tight">Event Room</p>
            <p className="text-tbbq-gradient font-heading text-base font-semibold leading-tight">
              Day {day}
            </p>
          </div>
          <span className="flex h-11 w-8 shrink-0 items-center justify-center rounded-md border-2 border-surface font-heading text-xl font-medium">
            {room}
          </span>
        </div>
        {/* programme card */}
        <div className="flex-1 rounded-lg bg-black/75 p-3.5">
          <p className="font-heading text-2xl font-medium">Programme</p>
          <div className="mt-1.5 h-px w-3/4 bg-surface/60" />
          <div className="mt-4 space-y-3">
            {slots.map((s) => (
              <div key={s.time} className="border-b border-white/25 pb-2.5">
                <p className="text-[10px] font-semibold text-surface/90">{s.time}</p>
                <p className="mt-0.5 text-xs leading-snug">{s.title}</p>
              </div>
            ))}
          </div>
        </div>
        {/* partner card */}
        <div className="flex items-center justify-center gap-3 rounded-lg bg-black/75 p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/partners/industriens-fond.svg"
            alt="Industriens Fond"
            className="h-3.5 w-auto"
          />
        </div>
      </div>
    </div>
  );
}

export function EventKit() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Stage / screen backdrop */}
      <Tile label="Stage & screen backdrop">
        <div className="relative aspect-video overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/backgrounds/bg-landscape-1.jpg"
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          {/* keep real black in the frame; the gradient should glow, not flood */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(115deg,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.45)_40%,rgba(0,0,0,0)_75%)]"
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-4 p-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/theme/emerging-white.svg"
              alt="Emerging from Agency"
              className="max-h-14 w-auto"
            />
            <span className="flex items-center gap-2">
              <span className="text-sm text-surface/90">by</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-white.svg" alt="TechBBQ" className="h-4 w-auto" />
            </span>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">
          Keynote backdrops, holding slides and livestream frames: an official
          gradient background with the season lockup and &quot;by TechBBQ&quot;.
          Keep a safe margin for stage furniture.
        </p>
      </Tile>

      {/* Partner logo grid */}
      <Tile label="Partner logo grid">
        <div className="grid aspect-video grid-cols-2 gap-3">
          <div className="flex items-center justify-center rounded-xl bg-card-2">
            <span className="font-heading text-lg font-medium text-foreground/90">partner logo</span>
          </div>
          <div className="rounded-xl bg-tbbq-gradient p-[1.5px]">
            <div className="relative flex size-full items-center justify-center overflow-hidden rounded-[11px] bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/backgrounds/bg-landscape-3.jpg"
                alt=""
                className="absolute inset-0 size-full object-cover opacity-70"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/partners/industriens-fond.svg"
                alt="Industriens Fond"
                className="relative h-4 w-auto"
              />
            </div>
          </div>
          <div className="flex items-center justify-center rounded-xl bg-card-2">
            <span className="font-heading text-lg font-medium text-foreground/90">partner logo</span>
          </div>
          <div className="flex items-center justify-center rounded-xl bg-card-2">
            <span className="font-heading text-lg font-medium text-foreground/90">partner logo</span>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">
          Partner logos sit in flat dark tiles, mono white, matched optical
          size, generous padding. The headline partner tile gets a 1.5px
          gradient stroke or a subtle gradient fill; never recolor a
          partner&apos;s mark.
        </p>
      </Tile>

      {/* Ticket / badge — front & back, replicas of the real 2026 print */}
      <Tile label="Ticket & lanyard · front and back" span>
        <div className="mx-auto grid max-w-[920px] grid-cols-2 gap-6">
          {/* FRONT */}
          <div className="relative aspect-[105/148] overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/backgrounds/bg-portrait-1.jpg"
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            {/* dark zone up top so the lockup sits on black, like the real ticket */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0)_80%)]"
            />
            <div className="relative flex h-full flex-col items-center justify-between p-6 text-center">
              <div className="flex w-full flex-col items-center gap-4 pt-14">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/theme/emerging-white.svg"
                  alt="Emerging from Agency"
                  className="w-3/4"
                />
                <span className="flex items-center gap-2">
                  <span className="text-sm text-surface/90">by</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/logo-white.svg" alt="TechBBQ" className="h-5 w-auto" />
                </span>
              </div>
              <div className="flex h-1/2 w-full flex-col items-center justify-end gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/partners/industriens-fond.svg"
                  alt="Industriens Fond"
                  className="h-6 w-auto"
                />
                <div className="flex h-4/5 w-full items-center justify-center rounded-lg border-2 border-dashed border-white/45 px-3">
                  <span className="text-sm uppercase tracking-[0.14em] text-white/70">
                    Name sticker goes here
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="relative aspect-[105/148] overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/backgrounds/bg-portrait-2.jpg"
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.4)_50%,rgba(0,0,0,0.55)_100%)]"
            />
            <div className="relative flex h-full flex-col items-center p-6 text-center text-surface">
              <div className="flex w-full flex-col items-center gap-2 pt-14">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/theme/emerging-white.svg"
                  alt="Emerging from Agency"
                  className="w-3/4"
                />
                <span className="flex items-center gap-2">
                  <span className="text-sm text-surface/90">by</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/logo-white.svg" alt="TechBBQ" className="h-5 w-auto" />
                </span>
              </div>
              <p className="mt-4 text-base font-semibold leading-tight">Download our event app</p>
              <p className="text-sm text-surface/85">Brella and get access to:</p>
              <div className="mb-2 mt-4 flex w-full flex-1 items-center justify-center gap-4">
                <div className="flex flex-col items-center">
                  <p className="text-xs font-bold uppercase tracking-wide">Scan here</p>
                  <span className="mt-2 flex size-44 items-center justify-center rounded-lg bg-surface p-2">
                    <QrCode className="size-full text-ink" strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
                <ul className="space-y-2 text-left">
                  {["Event floor map", "Full stage program", "AI matchmaking", "Side events"].map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-sm">
                      <Check className="size-4 shrink-0 text-orange" strokeWidth={3} aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="pb-1 text-sm">
                <span className="font-bold">WIFI:</span> BC-guest
              </p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          A6 print (105×148&nbsp;mm). Front: season lockup, &quot;by TechBBQ&quot;,
          Industriens Fond, dashed name-sticker zone. Back: Brella app QR,
          feature checklist with orange checks, venue wifi.
        </p>
      </Tile>

      {/* Roll-up banners */}
      <Tile label="Roll-up banners · 80×200" span>
        <div className="mx-auto grid max-w-[560px] grid-cols-2 gap-5">
          <Rollup
            day={1}
            room={1}
            slots={[
              { time: "09:30 - 10:30", title: "Opening Session" },
              { time: "11:00 - 12:00", title: "Founder's Event (Invite Only)" },
              { time: "13:00 - 16:00", title: "Partner Sessions" },
              { time: "16:30 - 18:00", title: "Hero Academy (Invite Only)" },
            ]}
          />
          <Rollup
            day={2}
            room={4}
            slots={[
              { time: "09:30 - 10:30", title: "Breakfast" },
              { time: "11:00 - 12:00", title: "AI Summit Keynotes" },
              { time: "13:00 - 16:00", title: "Breakout Sessions" },
            ]}
          />
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          Room programme roll-ups: the gradient background with stacked dark
          cards in Onest. Header carries the room number in a thin outlined
          frame and the day in the gradient; partner logos sit in the bottom
          card, mono white.
        </p>
      </Tile>

      {/* Signage / wayfinding */}
      <Tile label="Signage & wayfinding" span>
        <div className="grid gap-5 md:grid-cols-[1.6fr_1fr]">
          <div className="relative overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/backgrounds/bg-landscape-1.jpg"
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <div className="relative flex h-full min-h-44 flex-col justify-between p-6 text-surface">
              <div className="flex items-center gap-2 text-sm font-medium text-surface/90">
                <MapPin className="size-4" strokeWidth={1.5} /> Bella Center · Hall A
              </div>
              <div className="flex items-center gap-4">
                <span className="font-heading text-5xl font-medium lg:text-6xl">This Way</span>
                <svg
                  viewBox="0 0 96 24"
                  className="h-10 w-40 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M2 12h88M80 4l10 8-10 8" />
                </svg>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/photos/photo-9.jpg"
              alt="Bella Center Copenhagen entrance with the TechBBQ facade banner"
              className="size-full min-h-44 object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">
          Directional signs: the subtle dark background, white wayfinding type,
          thin directional arrows. Never plain default labels. On site at Bella
          Center, the brand scales up to the facade banner.
        </p>
      </Tile>
    </div>
  );
}
