import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

/*
 * Internal ideas log for the brand guide (local/dev use).
 * Ideas append to ideas.md in the repo root so they survive restarts
 * and can be read by humans and agents alike.
 */
const IDEAS_FILE = path.join(process.cwd(), "ideas.md");
const MAX_LEN = 2000;

// Single local Node process — in-memory limiter is fine here.
let recent: number[] = [];
function rateLimited() {
  const now = Date.now();
  recent = recent.filter((t) => now - t < 60_000);
  if (recent.length >= 10) return true;
  recent.push(now);
  return false;
}

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const raw = await fs.readFile(IDEAS_FILE, "utf8");
    const ideas = raw
      .split("\n")
      .filter((l) => l.startsWith("- "))
      .map((l) => {
        const m = l.match(/^- \*\*(.+?)\*\* (.*)$/);
        return m ? { date: m[1], text: m[2] } : { date: "", text: l.slice(2) };
      })
      .reverse();
    return NextResponse.json({ ideas });
  } catch {
    return NextResponse.json({ ideas: [] });
  }
}

export async function POST(req: Request) {
  if (rateLimited()) {
    return NextResponse.json(
      { error: { code: "rate_limited", message: "Slow down a little; try again in a minute." } },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: { code: "bad_json", message: "Body must be JSON." } },
      { status: 400 }
    );
  }
  const text =
    typeof body === "object" && body !== null && "text" in body
      ? String((body as { text: unknown }).text).trim()
      : "";
  if (!text || text.length > MAX_LEN) {
    return NextResponse.json(
      { error: { code: "invalid_text", message: `Idea must be 1 to ${MAX_LEN} characters.` } },
      { status: 422 }
    );
  }
  const date = new Date().toISOString().slice(0, 16).replace("T", " ");
  const line = `- **${date}** ${text.replace(/\r?\n/g, " ")}\n`;
  try {
    await fs.access(IDEAS_FILE).catch(async () => {
      await fs.writeFile(IDEAS_FILE, "# Brand guide — ideas & comments\n\n", "utf8");
    });
    await fs.appendFile(IDEAS_FILE, line, "utf8");
  } catch {
    return NextResponse.json(
      { error: { code: "write_failed", message: "Could not save the idea." } },
      { status: 500 }
    );
  }
  return NextResponse.json({ ok: true, idea: { date, text } });
}
