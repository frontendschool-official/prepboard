import type { MetadataRoute } from "next";
import { getQuestions, topics } from "@/lib/questions";

const base = process.env.SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const questions = await getQuestions();
  return [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly" },
    ...topics.map((t) => ({ url: `${base}/topics/${t.slug}`, changeFrequency: "weekly" as const })),
    ...questions.map((q) => ({ url: `${base}/q/${q.id}`, changeFrequency: "monthly" as const })),
  ];
}
