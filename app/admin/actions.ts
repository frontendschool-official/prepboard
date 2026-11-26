"use server";

import { updateTag } from "next/cache";
import { saveQuestion } from "@/lib/questions";

// Version 2: expire exactly what changed, and read your own write
export async function saveTitle(formData: FormData) {
  const id = Number(formData.get("id"));
  await saveQuestion(id, String(formData.get("title")));
  updateTag(`question-${id}`);
  updateTag("questions");
}
