import { it, expect, vi } from "vitest";
import { createHmac } from "node:crypto";

vi.mock("node:fs/promises", () => ({
  readFile: vi.fn(async () => "[]"), writeFile: vi.fn(), mkdir: vi.fn(),
}));
import { POST } from "@/app/api/webhooks/payments/route";

const body = JSON.stringify({ id: "evt_1", event: "payment.captured", payload: { user: "ananya", plan: "pro" } });
const sign = (raw: string) => createHmac("sha256", "test-secret").update(raw).digest("hex");

// A Route Handler is just a function: Request in, Response out
it("accepts a correctly signed event", async () => {
  const res = await POST(new Request("http://x/api/webhooks/payments",
    { method: "POST", body, headers: { "x-razorpay-signature": sign(body) } }));
  expect(res.status).toBe(200);
});

it("rejects a forged signature", async () => {
  const res = await POST(new Request("http://x/api/webhooks/payments",
    { method: "POST", body, headers: { "x-razorpay-signature": sign(body + " ") } }));
  expect(res.status).toBe(401);
});
