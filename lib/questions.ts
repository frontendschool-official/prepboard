import "server-only";

export type Topic = { slug: string; name: string; blurb: string };
export type Question = { id: number; topic: string; title: string; level: "Easy" | "Medium" | "Hard"; code?: string };

export const topics: Topic[] = [
  { slug: "react", name: "React", blurb: "Hooks, rendering, state" },
  { slug: "javascript", name: "JavaScript", blurb: "Closures, async, the event loop" },
  { slug: "nextjs", name: "Next.js", blurb: "App Router, caching, Server Components" },
  { slug: "css", name: "CSS", blurb: "Layout, specificity, performance" },
];

// A tiny file-based "database" so edits survive across requests
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { cacheTag } from "next/cache";
import { seed } from "./seed";

const DB = process.cwd() + "/.data/questions.json";

async function readAll(): Promise<Question[]> {
  try {
    return JSON.parse(await readFile(DB, "utf8"));
  } catch {
    await mkdir(process.cwd() + "/.data", { recursive: true });
    await writeFile(DB, JSON.stringify(seed, null, 2));
    return seed;
  }
}

export async function saveQuestion(id: number, title: string) {
  const all = await readAll();
  await writeFile(DB, JSON.stringify(all.map((q) => (q.id === id ? { ...q, title } : q)), null, 2));
}

// Pretend this is a database call
export async function getQuestions(topic?: string) {
  "use cache";
  cacheTag("questions");
  const questions = await readAll();
  return topic ? questions.filter((q) => q.topic === topic) : questions;
}

export async function getQuestion(id: number) {
  "use cache";
  cacheTag(`question-${id}`);
  console.log(`[cache miss] getQuestion(${id})`);
  const questions = await readAll();
  return questions.find((q) => q.id === id) ?? null;
}

export async function getAllIds() {
  "use cache";
  return (await readAll()).map((q) => q.id);
}
