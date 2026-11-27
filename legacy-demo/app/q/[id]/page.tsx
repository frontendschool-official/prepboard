import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { QUESTIONS, getQuestion } from "@/lib/questions";

// getStaticPaths  →  generateStaticParams
export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ id: String(q.id) }));
}
// getStaticProps' revalidate: 60  →  segment config
export const revalidate = 60;

// <Head><title>  →  generateMetadata
export async function generateMetadata({ params }: PageProps<"/q/[id]">): Promise<Metadata> {
  const q = await getQuestion(Number((await params).id));
  return { title: q ? `${q.title} · PrepBoard` : "Not found" };
}

// getStaticProps + the component  →  one async Server Component
export default async function QuestionPage({ params }: PageProps<"/q/[id]">) {
  const q = await getQuestion(Number((await params).id));
  if (!q) notFound();   // was: return { notFound: true }
  return (
    <>
      <h1>{q.title}</h1>
      <p>{q.topic} · {q.level}</p>
      <p>{q.answer}</p>
    </>
  );
}
