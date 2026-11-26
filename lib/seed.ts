import type { Question } from "./questions";

export const seed: Question[] = [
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
