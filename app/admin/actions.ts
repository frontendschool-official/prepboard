"use server";

import { z } from "zod";
import { updateTag } from "next/cache";
import { getSession } from "@/lib/db";
import { saveQuestion } from "@/lib/questions";

// Everything a Server Action receives comes from the network. Treat it like a public API.
const Input = z.object({
  id: z.coerce.number().int().positive(),
  title: z.string().trim().min(10, "Title must be at least 10 characters").max(120, "Keep it under 120 characters"),
});

export type SaveState = { ok: boolean; message?: string; errors?: { title?: string[] }; values?: { title: string } };

export async function saveTitle(_prev: SaveState, formData: FormData): Promise<SaveState> {
  // 1. Who is calling? (never trust the page that rendered the form)
  const session = await getSession();
  if (session.role !== "admin") return { ok: false, message: "You're not allowed to edit questions." };

  // 2. Is the input valid?
  const parsed = Input.safeParse({ id: formData.get("id"), title: formData.get("title") });
  if (!parsed.success) {
    // send the input back: React resets the form after an action, so we refill it
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors, values: { title: String(formData.get("title") ?? "") } };
  }

  // 3. Do the work, then tell the cache
  await new Promise((r) => setTimeout(r, 500)); // pretend: a slower real database write
  await saveQuestion(parsed.data.id, parsed.data.title);
  updateTag(`question-${parsed.data.id}`);
  updateTag("questions");
  return { ok: true, message: "Saved" };
}
