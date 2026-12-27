import { NextResponse } from "next/server";
import { checkMessage } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
/** Per server instance, so it slows abuse down rather than stopping it outright. */
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const originHost = origin && URL.canParse(origin) ? new URL(origin).host : origin;
  if (origin && originHost !== request.headers.get("host")) return fail(403, "Wrong origin.");
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return fail(413, "Message too long.");

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail(400, "Invalid request.");
  }
  const { value, errors } = checkMessage(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
  // Hidden field: people leave it empty, bots fill it in.
  if (body?.website) return NextResponse.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return fail(503, "The contact form isn't set up yet.");
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return fail(429, "Too many messages.");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: value.email,
        subject: `Portfolio message from ${value.name}`,
        text: `${value.name} <${value.email}>\n\n${value.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Resend refused the message:", response.status);
      return fail(502, "The message couldn't be sent.");
    }
  } catch (error) {
    console.error("Resend request failed:", error instanceof Error ? error.name : "unknown");
    return fail(502, "The message couldn't be sent.");
  }
  return NextResponse.json({ ok: true });
}
