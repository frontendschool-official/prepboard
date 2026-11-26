import "server-only";

export type Topic = { slug: string; name: string; blurb: string };
export type Question = { id: number; topic: string; title: string; level: "Easy" | "Medium" | "Hard" };

export const topics: Topic[] = [
  { slug: "react", name: "React", blurb: "Hooks, rendering, state" },
  { slug: "javascript", name: "JavaScript", blurb: "Closures, async, the event loop" },
  { slug: "nextjs", name: "Next.js", blurb: "App Router, caching, Server Components" },
  { slug: "css", name: "CSS", blurb: "Layout, specificity, performance" },
];

const questions: Question[] = [
  { id: 1, topic: "react", title: "Why does useEffect run twice in dev?", level: "Easy" },
  { id: 2, topic: "react", title: "When does useMemo actually help?", level: "Medium" },
  { id: 3, topic: "react", title: "How does reconciliation use keys?", level: "Medium" },
  { id: 4, topic: "javascript", title: "Explain the event loop with one example", level: "Medium" },
  { id: 5, topic: "javascript", title: "Implement debounce from scratch", level: "Easy" },
  { id: 6, topic: "nextjs", title: "Walk me through a request in the App Router", level: "Hard" },
  { id: 7, topic: "nextjs", title: "What is the RSC payload?", level: "Hard" },
  { id: 8, topic: "css", title: "Flexbox vs Grid: when to use which", level: "Easy" },
];

// Pretend this is a database call (we'll swap in a real DB later in the series)
export async function getQuestions(topic?: string) {
  "use cache";
  await new Promise((r) => setTimeout(r, 40));
  return topic ? questions.filter((q) => q.topic === topic) : questions;
}
