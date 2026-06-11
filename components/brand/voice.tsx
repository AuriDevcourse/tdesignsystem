import { Check, X } from "lucide-react";

const TRAITS = [
  { word: "Energetic & optimistic", note: "High energy and momentum. Positive, never hype." },
  { word: "Warm & welcoming", note: "Approachable and inclusive to founders and investors at every stage." },
  { word: "Confident, not arrogant", note: "Assured and grounded. Never boastful or self-congratulatory." },
  { word: "Community-first", note: "Everything is about the ecosystem and connection, not self-promotion." },
  { word: "Nordic", note: "Proud of Nordic innovation and collaboration culture." },
  { word: "Authentic", note: "Real conversations, real relationships, real outcomes." },
];

const REWRITES = [
  {
    before:
      "We're thrilled to announce a game-changing, best-in-class platform that creates synergy across the ecosystem.",
    after:
      "TechBBQ is back in Copenhagen, and this year the Nordic ecosystem gets bigger. Here's what's new for founders and investors.",
  },
  {
    before: "Don't miss out, act now, limited spots, you won't want to miss this!",
    after:
      "Pre-register now and join us at the Bella Center. Reach out if you want to be part of it.",
  },
];

const VOCAB = {
  use: ["ecosystem", "founders", "investors", "community", "the Nordics", "momentum", "scaling", "impact", "connections", "collaboration"],
  avoid: ["synergy", "disruption", "game-changer", "cutting-edge", "best-in-class", "leverage", "thrilled to announce", "excited to share"],
};

const RULES = [
  "Write like a real person at TechBBQ, to founders and investors as peers.",
  "Short paragraphs (2–3 sentences), active voice, clear verbs. No walls of text.",
  "Be specific and factual. Never invent dates, numbers, partners or outcomes.",
  "No corporate buzzwords and no breathless hype. Confident, not loud.",
  "CTAs invite, never pressure (“Join us in Copenhagen”, not “Act now!”).",
  "Emojis only in social copy: 1 to 5 per post, at the start or end of a line, never mid-sentence.",
];

export function Voice() {
  return (
    <div className="space-y-10">
      {/* essence */}
      <blockquote className="rounded-2xl bg-card p-7 text-lg leading-relaxed text-foreground sm:text-xl">
        “The well-connected insider who introduces the right people to each other
        over a good drink. They don&apos;t need to be the loudest in the room.
        Everyone already knows they&apos;re worth talking to.”
      </blockquote>

      {/* traits */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TRAITS.map((t) => (
          <div key={t.word} className="rounded-2xl bg-card p-6">
            <p className="text-base font-medium">{t.word}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.note}</p>
          </div>
        ))}
      </div>

      {/* before / after */}
      <div className="grid gap-4 md:grid-cols-2">
        {REWRITES.map((r, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-border">
            <div className="border-b border-border bg-card p-5">
              <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-red">
                <X className="size-3.5" /> Off-brand
              </span>
              <p className="text-sm leading-relaxed text-muted line-through decoration-muted/40">
                {r.before}
              </p>
            </div>
            <div className="bg-card-2 p-5">
              <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground">
                <Check className="size-3.5" /> On-brand
              </span>
              <p className="text-sm leading-relaxed text-foreground">{r.after}</p>
            </div>
          </div>
        ))}
      </div>

      {/* vocabulary */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-card p-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">Use naturally</p>
          <div className="flex flex-wrap gap-2">
            {VOCAB.use.map((w) => (
              <span key={w} className="rounded-full border border-border px-3 py-1 text-sm">{w}</span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-card p-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-red">Avoid</p>
          <div className="flex flex-wrap gap-2">
            {VOCAB.avoid.map((w) => (
              <span key={w} className="rounded-full border border-border px-3 py-1 text-sm text-muted line-through decoration-muted/40">{w}</span>
            ))}
          </div>
        </div>
      </div>

      {/* rules */}
      <div className="rounded-2xl bg-card p-7">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">How we write</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {RULES.map((r, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
              <Check className="mt-0.5 size-4 shrink-0 text-red" />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
