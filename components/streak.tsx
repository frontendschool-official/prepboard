import { cookies } from "next/headers";

// Reads a cookie, so it's request-specific: it streams in after the static shell
export async function Streak() {
  const store = await cookies();
  await new Promise((r) => setTimeout(r, 300)); // pretend: look up the streak in the DB
  const days = Number(store.get("streak")?.value ?? 0);
  return <p className="streak">🔥 {days}-day streak</p>;
}
