import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";

// A fake database with realistic latency, and a log so we can SEE the timeline
async function query<T>(name: string, ms: number, value: T): Promise<T> {
  const now = () => Math.round(performance.timeOrigin + performance.now());
  const start = now();
  await new Promise((r) => setTimeout(r, ms));
  console.log(`[db] ${name} ${start} ${now()}`);
  return value;
}

export async function getSessionRaw() {
  const user = (await cookies()).get("user")?.value ?? "guest";
  return query("session", 150, { user, name: user === "devesh" ? "Devesh" : "Guest" });
}
// React cache(): one call per request, however many components ask
export const getSession = cache(getSessionRaw);

export async function getAttempts(user: string, id: number) {
  return query("attempts", 600, [{ at: "2 days ago", result: "partial" }, { at: "today", result: "solved" }]);
}
export async function getComments(id: number) {
  return query("comments", 600, [
    { by: "ananya", text: "The cleanup function is the key part interviewers look for." },
    { by: "rahul", text: "Strict Mode double-invokes effects only in development." },
  ]);
}
export async function getRelated(topic: string) {
  return query("related", 600, ["When does useLayoutEffect run?", "How do you cancel a fetch in useEffect?"]);
}
export async function getStatsFor(id: number) {
  return query("stats", 600, { attempts: 1284, solveRate: 0.62 });
}
