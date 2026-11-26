import "server-only";
import { scryptSync, timingSafeEqual } from "node:crypto";

// Demo users. Passwords are stored as scrypt hashes, never as plain text.
const hash = (pw: string, salt: string) => scryptSync(pw, salt, 32).toString("hex");
const USERS = [
  { user: "devesh", role: "admin" as const, salt: "s1", hash: hash("prepboard-admin", "s1") },
  { user: "ananya", role: "user" as const, salt: "s2", hash: hash("prepboard-user", "s2") },
];

export function checkPassword(user: string, password: string) {
  const u = USERS.find((x) => x.user === user);
  const candidate = Buffer.from(hash(password, u?.salt ?? "none"));
  const ok = !!u && timingSafeEqual(candidate, Buffer.from(u.hash));
  return ok ? { user: u!.user, role: u!.role } : null;
}
