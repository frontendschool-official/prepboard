import { createHmac, timingSafeEqual } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";

const SEEN = process.cwd() + "/.data/webhook-events.json";

// Razorpay-style: the provider signs the RAW body with a shared secret
function verify(raw: string, signature: string | null) {
  if (!signature) return false;
  const expected = createHmac("sha256", process.env.PAYMENT_WEBHOOK_SECRET!).update(raw).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const raw = await request.text(); // read the raw body BEFORE parsing
  if (!verify(raw, request.headers.get("x-razorpay-signature"))) {
    return Response.json({ error: "bad signature" }, { status: 401 });
  }
  const event = JSON.parse(raw) as { id: string; event: string; payload: { user: string; plan: string } };

  // Providers retry. Make it idempotent: process each event id once
  const seen: string[] = JSON.parse(await readFile(SEEN, "utf8").catch(() => "[]"));
  if (seen.includes(event.id)) return Response.json({ ok: true, duplicate: true });
  await mkdir(process.cwd() + "/.data", { recursive: true });
  await writeFile(SEEN, JSON.stringify([...seen, event.id]));

  console.log(`[webhook] ${event.event}: ${event.payload.user} upgraded to ${event.payload.plan}`);
  return Response.json({ ok: true });
}
