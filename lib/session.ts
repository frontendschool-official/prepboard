import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export type Session = { user: string; role: "admin" | "user"; exp: number };

const SECRET = process.env.SESSION_SECRET;
if (!SECRET) throw new Error("SESSION_SECRET is not set");

const b64 = (s: string) => Buffer.from(s).toString("base64url");
const sign = (data: string) => createHmac("sha256", SECRET!).update(data).digest("base64url");

// token = base64url(json) + "." + HMAC(json). Anyone can READ it, nobody can CHANGE it.
export function encode(session: Session) {
  const data = b64(JSON.stringify(session));
  return `${data}.${sign(data)}`;
}

export function decode(token: string | undefined): Session | null {
  if (!token) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const a = Buffer.from(sign(data)), b = Buffer.from(sig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null; // tampered
  const s = JSON.parse(Buffer.from(data, "base64url").toString()) as Session;
  return s.exp > Date.now() ? s : null; // expired
}
