"use server";

import { z } from "zod";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { getSession } from "@/lib/db";

const FILE = process.cwd() + "/.data/bookmarks.json";

async function readAll(): Promise<Record<string, number[]>> {
  try { return JSON.parse(await readFile(FILE, "utf8")); } catch { return {}; }
}

export async function toggleBookmark(id: number, save: boolean) {
  const session = await getSession();
  if (session.user === "guest") return { ok: false as const };
  const qid = z.number().int().positive().parse(id);
  await new Promise((r) => setTimeout(r, 600)); // pretend: a slow write
  const all = await readAll();
  const mine = new Set(all[session.user] ?? []);
  if (save) mine.add(qid); else mine.delete(qid);
  all[session.user] = [...mine];
  await mkdir(process.cwd() + "/.data", { recursive: true });
  await writeFile(FILE, JSON.stringify(all));
  return { ok: true as const, saved: save };
}
