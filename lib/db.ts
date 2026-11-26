import "server-only";
import { cache, experimental_taintObjectReference as taintObjectReference } from "react";
import { cacheLife } from "next/cache";
import { cookies } from "next/headers";
import { getCurrentUser } from "./dal";

// A fake database with realistic latency, and a log so we can SEE the timeline
async function query<T>(name: string, ms: number, value: T): Promise<T> {
  const now = () => Math.round(performance.timeOrigin + performance.now());
  const start = now();
  await new Promise((r) => setTimeout(r, ms));
  console.log(`[db] ${name} ${start} ${now()}`);
  return value;
}

export async function getSessionRaw() {
  const s = await getCurrentUser(); // verified, signed cookie (lib/dal.ts)
  const user = s?.user ?? "guest";
  return query("session", 150, { user, role: s?.role ?? "user", name: user === "guest" ? "Guest" : user[0].toUpperCase() + user.slice(1) });
}
// React cache(): one call per request, however many components ask
export const getSession = cache(getSessionRaw);

// The user is an ARGUMENT, so it's part of the cache key: one entry per user per question
export async function getAttempts(user: string, id: number) {
  "use cache";
  cacheLife("minutes");
  console.log(`[cache miss] getAttempts(${user}, ${id})`);
  return query("attempts", 600, [{ at: "2 days ago", result: "partial" }, { at: "today", result: "solved" }]);
}
export async function getCommentRows(id: number) {
  const rows = await query("comments", 600, [
    // rows as they come from the database
    { by: "ananya", text: "The cleanup function is the key part interviewers look for.", email: "ananya@example.com", ip: "203.0.113.24" },
    { by: "rahul", text: "Strict Mode double-invokes effects only in development.", email: "rahul@example.com", ip: "198.51.100.7" },
  ]);
  // Mark raw rows: React throws if one is ever passed to a Client Component
  for (const row of rows) taintObjectReference("Raw comment rows contain emails and IPs. Map them to public fields first.", row);
  return rows;
}

// What the UI is allowed to see
export async function getComments(id: number) {
  return (await getCommentRows(id)).map(({ by, text }) => ({ by, text }));
}
export async function getRelated(topic: string) {
  "use cache";
  cacheLife("hours");
  console.log(`[cache miss] getRelated(${topic})`);
  return query("related", 600, ["When does useLayoutEffect run?", "How do you cancel a fetch in useEffect?"]);
}
export async function getStatsFor(id: number) {
  "use cache";
  cacheLife("minutes");
  console.log(`[cache miss] getStatsFor(${id})`);
  return query("stats", 600, { attempts: 1284, solveRate: 0.62 });
}
