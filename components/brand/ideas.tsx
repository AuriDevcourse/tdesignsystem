"use client";

import * as React from "react";
import { Lightbulb, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

type Idea = { date: string; text: string };

/*
 * Internal comments box: ideas append to ideas.md in the repo root
 * via /api/ideas, so they persist and are easy to act on later.
 */
export function Ideas() {
  const [ideas, setIdeas] = React.useState<Idea[]>([]);
  const [text, setText] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "saving" | "error">("idle");

  React.useEffect(() => {
    fetch("/api/ideas")
      .then((r) => r.json())
      .then((d) => setIdeas(d.ideas ?? []))
      .catch(() => {});
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setStatus("saving");
    try {
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value }),
      });
      if (!res.ok) throw new Error();
      const d = await res.json();
      setIdeas((prev) => [d.idea, ...prev]);
      setText("");
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <form onSubmit={submit} className="rounded-2xl bg-card p-6">
        <label htmlFor="idea-text" className="flex items-center gap-2 text-sm font-medium">
          <Lightbulb className="size-4" strokeWidth={1.5} aria-hidden />
          What should this guide do better?
        </label>
        <textarea
          id="idea-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          rows={4}
          placeholder="Drop an idea, a fix, or a missing piece"
          className="mt-3 w-full resize-y rounded-lg border border-gray-200/40 bg-card-2 p-4 text-sm text-foreground placeholder:text-foreground/50 outline-none transition-colors focus-visible:border-surface focus-visible:ring-2 focus-visible:ring-surface/30"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs text-muted">
            Saved to <code className="rounded bg-card-2 px-1.5 py-0.5">ideas.md</code> in the repo.
          </p>
          <Button size="sm" type="submit" disabled={status === "saving" || !text.trim()}>
            {status === "saving" ? "Saving" : "Save idea"} <Send className="size-3.5" strokeWidth={1.5} />
          </Button>
        </div>
        {status === "error" && (
          <p role="alert" className="mt-2 text-xs text-red">
            Could not save; is the dev server running locally?
          </p>
        )}
      </form>

      <div className="rounded-2xl bg-card p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Logged ideas</p>
        {ideas.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Nothing yet. First idea sets the direction.</p>
        ) : (
          <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
            {ideas.map((i, k) => (
              <li key={k} className="rounded-lg bg-card-2 p-3">
                <p className="text-sm leading-relaxed text-foreground">{i.text}</p>
                {i.date && <p className="mt-1 text-[11px] text-muted">{i.date}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
