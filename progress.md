# TechBBQ Design System — Progress

A brand-guide website for TechBBQ, built from the 2025/2026 Figma exports and brand assets.

**Stack:** Next.js 16 · React 19 · Tailwind v4 (`@theme` tokens) · TypeScript
**Branch:** `feat/design-system` · **Dev:** `npm run dev` (usually :3002) · **Build:** green

---

## 2026-06-10 — Aligned to the NEW website design (sections-2026.svg)

The guide now follows the 2026 techbbq.dk redesign exactly. Reference exports live at
`Desktop/TBBQ/Website_TechBBQ/sections-2026.svg` + `icons-2026.svg` (copied from Downloads).

Spec extracted from the SVGs (canonical values, read from the SVG XML):
- **Page bg `#0D0D0D`** (was #0A0A0A) · card `#131313` · raised `#191919` · text `#F2F2F2`
- **Cards are borderless** — depth via surface steps, not strokes
- **Primary CTA = white pill** (`#F2F2F2`, dark text); red pill secondary; outline = `#F2F2F2` @ 40%; trailing icons in a `white/22` circle chip (ButtonIconChip)
- Button heights 36/44/52 · nav 72px r8 `#0D0D0D`/45 + blur, link hover `white/15`
- Inputs 50px r8 bg `#131313` border `#D9D9D9`/40 · checkbox 16px r4, checked `#F5F5F5`
- **Functional status colors are back**: green `#00C11A` (open/live), teal `#10C8A7` (tags) — dots & badges only
- Eyebrow = red dot + uppercase tracked label; page dots 18×6 active / 6×6 `#818083`
- Icons: Lucide @ **1.5px stroke**, sizes 44/32/16/12
- Event facts updated: **August 26-27 · Bella Center Copenhagen** (was September/Lokomotivværkstedet)

New sections added (brand-guide best-practice research):
- **Foundation** (mission · promise · audience) — uses the real site copy
- **Layout & grid** (container, radius scale, hairline rules)
- **Web patterns** (`components/brand/web-patterns.tsx`): CTA row, ticket card, speaker card,
  initiative card, news card, newsletter signup w/ inline Subscribe, carousel controls + page dots
- **Motion** (ambient drift, 150-200ms interactions, reduced-motion)
- **Footer** rebuilt as the site pattern: gradient backdrop + ink panel ("Questions about the brand?" + link columns + legal row)
- StatusBadge + Tag components in `components/ui/badge.tsx`; purple removed from tokens (it was Figma's annotation color)

### Same day, round 2 (Auri feedback)
- **Photography**: 10 real event photos (from Auri's Drive download) optimized to 1600px/q82 → `public/brand/photos/photo-1..10.jpg`; Imagery section now a dense photo grid (photo-5 portrait spans 2 rows) + rewritten guidance (candid/people-first/warm). Old marketing-*.jpg removed from public.
- **Official logo files**: SVG + PNG for wordmark+icon in white/red/gradient copied into `public/brand/` (from Drive download). Downloads section restructured: Logos (SVG·PNG pill links) / Theme & graphics / For developers.
- **Color palette**: redesigned to continuous stacked color bands ("color after color"), brand strip + neutrals strip + functional strip; Swatch grid and colour-palette.jpg dropped.
- **Theme section**: only the two lockups (emerging white/black); application examples removed.
- **tokens.json decision**: kept, grouped under "For developers" with explainer copy (it's the machine-readable version of the guide for devs/agents).

### Same day, round 3 (Auri feedback: brand content, not website content)
**Principle locked in: the website reference defines how this guide LOOKS, not what it CONTAINS. The guide documents the brand only.**
- Removed: Functional colors from the palette (green/teal are product-UI dots, not brand), the whole "Web patterns" section (web-patterns.tsx deleted), the Motion section, gradient button + gradient badge + gradient surface + accordion from Components (accordion = web component, not brand).
- **Labels/badges are rounded squares (8px), NOT pills** — pills are buttons only. Badge/StatusBadge restyled. Inputs stay 50px/8px.
- **Backgrounds section**: extracted the official background set from `Website_TechBBQ/Backgrounds.svg` → `public/brand/backgrounds/` (12 files: landscape 1200×627, square 1080×1080, portrait 1080×1350 × bold/deep-red/subtle/minimal) + 2 gradient elements from `Gradient elements.svg` (element-orbs.png, element-flow.png). Section shows all formats; downloads added.
- **Icons**: expanded to 28 Lucide icons incl. brand-sheet equivalents (Rocket, Blend, Coins, WandSparkles, Eye, Target, CookingPot, Handshake, Mic...). NOTE: installed lucide-react has NO Linkedin/Instagram/Youtube exports (brand icons removed from Lucide).
- **Photography**: true bento — 10 photos fill a 4×3 grid exactly (photo-5 tall, photo-9 wide col-span-2), no empty cells.
- **Event kit rebuilt from real assets**: stage backdrop = official bg + theme lockup + "by TechBBQ"; partner logo grid copied from the marketing-kit Grid (dark tiles, gradient-stroked main-partner tile); badge = replica of `2026 Season/Prints/Ticket_Front_Side_2026_105x148mm.pdf` (theme lockup, by TechBBQ, MAIN PARTNER, dashed name-sticker zone, 105:148 ratio); signage on subtle bg. Role color-coded badges removed (not real).

---

## What it is
A single-page **brand guide** (not a marketing homepage). It documents and showcases the TechBBQ identity so any new project starts on-brand. Dark theme throughout, warm orange→red gradient as the signature accent.

## Status: working, deployable. One asset pending from Auri.

### Sections (all built)
- **Cover** — gradient backdrop, brand statement
- **Principles** — Bold & warm · Community-first · Forward-looking
- **Logo** — full system (white/red/black/gradient + icon marks), clear-space + do/don't
- **Color** — palette + signature gradient + neutrals, HEX/RGB/CMYK values, WCAG 2.2 AA pairs
- **Typography** — Onest (display/headings, **Medium** weight) + Inter (body), the scale
- **Statement band** — full-bleed gradient (uses the hero `Shimmer` background)
- **Voice & tone** — the REAL TechBBQ voice (from the `toneofvoice` project KB): essence, traits, before/after rewrites, use/avoid vocab, writing rules
- **Background** — the warm mesh, explained
- **Iconography** — Lucide, 2px stroke, a11y rules
- **Imagery** — the real 2026 marketing campaign visuals
- **Components** — buttons, badges, card, form (input/checkbox/segmented), accordion, gradient surface
- **Event kit** — stage/screen backdrop, sponsor lockup, badges & lanyards, signage
- **2026 Theme** — "Emerging from Agency" lockups + example applications (theme changes yearly)
- **Downloads** — full brand-kit ZIP + individual logos, theme, icons, palette, tokens.json, theme.css
- Floating nav, minimal footer

## Key facts / decisions
- **Dark theme.** background `#0A0A0A`, card `#131313`, foreground `#F2F2F2`.
- **Brand red `#CE0F2E`** (the `#CA0F2E` in some exports is an artifact). Gradient `#FA7000 · #FF2600 · #CE0F2E` @120°.
- **No status colors** — green/teal removed; the brand has no status palette.
- **Type:** Onest **Medium (500)**, not bold, on display. Hero headline 104px, eyebrow 24px.
- **Layout:** `.wrap` container ≈ 90% width (hugs edges), not a narrow centered column.
- **Imagery source:** `Desktop/TBBQ/2026 Season/Marketing campaigns/` (NOT the generic bg1-6.jpg).
- **Theme is annual:** swap the `public/brand/theme/` assets each season; rest of the guide stays.

## Real assets (in `public/brand/`)
Logos (white/red/black/gradient/outlined + icon marks), favicon, 2026 theme lockups (`theme/`), marketing visuals (`photos/marketing-*.jpg`), icons.svg, colour-palette.jpg, lines.png, tokens.json, theme.css. Source of truth: `Desktop/TBBQ/2025 stuff/TechBBQ Brand/` + `2026 Season/`.

## Tooling
- `npm run zip:assets` / **prebuild** — bundles `public/brand/` into `techbbq-brand-kit.zip` (adm-zip).
- **Agentation** — dev-only annotation toolbar (`app/layout.tsx`) + MCP server. Annotate the live page → syncs to Claude. Restart Claude Code to load the MCP.
- `scripts/shots.mjs` — headless Chrome (playwright-core) screenshots each section to `shots/` for self-review.

### Same day, round 4 — animated gradient backdrop (OrbBackdrop)
- **`components/brand/orb-backdrop.tsx`** replaces Shimmer everywhere (shimmer.tsx deleted, mesh CSS removed). Two blurred orbs with the exact brand radial stops (`#FA7000` 19% → `#CE0F2E`, 55% opacity — read from the SVG gradient defs), `mix-blend-mode: screen` so they glow brighter and **melt together where they overlap** (the gradient-elements effect), drifting on 16s/22s loops (sped up + orbs enlarged to 74%/58% width after Auri couldn't see the motion). `subtle` prop = dim corner glow for content surfaces; `fade` blends into the page. Used on hero, statement band, footer + demoed in Backgrounds "In motion" as two full-width 420px boxes (bold / subtle).
- The pending `techbbq-bg.png` static hero image is now obsolete — the animated backdrop supersedes it.
- **Gotcha:** running `npm run build` while `npm run dev` shares `.next` left Turbopack dev serving stale CSS (new classes silently missing). Fix: stop dev, delete `.next`, restart.

### Same day, round 5 — official logos + ticket back + roll-ups + Agentation feedback
- Official theme lockups swapped in (`2026 Season/New Theme/SVG/EmAgency w/B.svg` → `public/brand/theme/`); Industriens Fond logo at `public/brand/partners/industriens-fond.svg` (badge + main-partner grid tile).
- **Ticket back replica** (from `Ticket_Back_Side_2026_105x148mm.pdf`): Brella app pitch, SCAN HERE QR tile, orange-check feature list, "WIFI: BC-guest". Ticket tile now shows front & back side by side (lg:col-span-2).
- **Roll-up banners** (from 2025 `80x200cm Events` PDF, restyled to 2026): `Rollup` component in event-kit — gradient bg, stacked black/75 cards, Event Room + gradient "Day N" + outlined room number, Programme slots, partner strip. Two shown (Day 1 Room 1, Day 2 Room 4).
- Agentation feedback: "In motion" boxes → **h-svh full-screen**; badge top group pushed down (pt-8) for balance; signage venue = **Bella Center** (new 2026 venue); stage backdrop + ticket front have black gradient overlays ("a little bit of black, not fully gradient").

### 2026-06-10 — round 6: icon additions + ticket-back fixes (Agentation feedback)
- **Iconography**: added `Clock` to the icon grid (next to Calendar) — completes the time + location pair with the existing `MapPin`. Recommended pairing for event metadata: `Clock` + `MapPin`, 1.5px stroke.
- **Ticket back** (event-kit): theme lockup now matches the front exactly (`w-3/4` lockup, `text-sm` "by", `h-5` TechBBQ mark — was half-size); QR enlarged 96px → 224px (`size-56`), bottom-aligned so it almost touches the WIFI line, checklist sits to its right (`self-center`).
- **Gotcha:** letting the square QR auto-fill the row height (`flex-1 aspect-square`) made it wider than the card's free width and pushed the checklist out — cap with a fixed size instead.
- Verified via `scripts/shots.mjs` screenshots. Note: sticky nav overlapping a card in `shots/event.png` is a capture artifact, not a layout bug. Pre-existing hydration warning on the demo email input is a password-manager extension injecting attributes — not a code issue.

## Pending
- [ ] Optional, not started: email-signature template, downloadable PDF of the guide, social-icon decision (Lucide dropped Linkedin/Instagram/Youtube).

## Run
```bash
npm install
npm run dev      # http://localhost:3002
npm run build    # regenerates the brand-kit zip, then builds
```

_Last updated: 2026-06-10_
