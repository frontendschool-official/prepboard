import "server-only";

export type Topic = { slug: string; name: string; blurb: string };
export type Question = { id: number; topic: string; title: string; level: "Easy" | "Medium" | "Hard"; code?: string };

export const topics: Topic[] = [
  { slug: "react", name: "React", blurb: "Hooks, rendering, state" },
  { slug: "javascript", name: "JavaScript", blurb: "Closures, async, the event loop" },
  { slug: "nextjs", name: "Next.js", blurb: "App Router, caching, Server Components" },
  { slug: "css", name: "CSS", blurb: "Layout, specificity, performance" },
];

const questions: Question[] = [
  { id: 1, topic: "react", title: "Why does useEffect run twice in dev?", level: "Easy",
    code: "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);" },
  { id: 2, topic: "react", title: "When does useMemo actually help?", level: "Medium",
    code: "const sorted = useMemo(\n  () => items.toSorted(byDate),\n  [items]\n);" },
  { id: 3, topic: "react", title: "How does reconciliation use keys?", level: "Medium",
    code: "{todos.map((t) => (\n  <Todo key={t.id} todo={t} />\n))}" },
  { id: 4, topic: "javascript", title: "Explain the event loop with one example", level: "Medium",
    code: "setTimeout(() => console.log('timeout'));\nPromise.resolve().then(() => console.log('micro'));\nconsole.log('sync');" },
  { id: 5, topic: "javascript", title: "Implement debounce from scratch", level: "Easy",
    code: "function debounce(fn, ms) {\n  let t;\n  return (...args) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...args), ms);\n  };\n}" },
  { id: 6, topic: "nextjs", title: "Walk me through a request in the App Router", level: "Hard" },
  { id: 7, topic: "nextjs", title: "What is the RSC payload?", level: "Hard" },
  { id: 8, topic: "css", title: "Flexbox vs Grid: when to use which", level: "Easy",
    code: ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n}" },
];

// Pretend this is a database call
export async function getQuestions(topic?: string) {
  "use cache";
  await new Promise((r) => setTimeout(r, 40));
  return topic ? questions.filter((q) => q.topic === topic) : questions;
}

export async function getQuestion(id: number) {
  "use cache";
  await new Promise((r) => setTimeout(r, 40));
  return questions.find((q) => q.id === id) ?? null;
}

export async function getAllIds() {
  "use cache";
  return questions.map((q) => q.id);
}
