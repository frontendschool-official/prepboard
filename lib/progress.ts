import "server-only";
import { cookies } from "next/headers";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function userId() {
  return (await cookies()).get("user")?.value ?? "guest";
}

// Fast: a single indexed query
export async function getStats() {
  await userId();
  await wait(300);
  return { solved: 42, streak: 12, accuracy: 0.81 };
}

// Medium: 12 weeks of activity
export async function getActivity() {
  await userId();
  await wait(1200);
  return Array.from({ length: 84 }, (_, i) => (i * 7919) % 5);
}

// Slow: a call to a recommendation service
export async function getRecommendations() {
  const id = await userId();
  await wait(3000);
  if (id === "broken") throw new Error("Recommendation service timed out");
  return ["Implement a debounce with leading edge", "Explain useLayoutEffect vs useEffect", "Build an accessible modal"];
}
