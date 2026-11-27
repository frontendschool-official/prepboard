import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { topics, getQuestions } from "@/lib/questions";
import { QuestionList } from "@/components/question-list";
import { TopicNotes } from "@/components/topic-notes";

export async function generateMetadata({ params }: PageProps<"/topics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  return topic
    ? { title: `${topic.name} interview questions`, description: `${topic.name}: ${topic.blurb}. Practise with real interview questions.`,
        alternates: { canonical: `/topics/${topic.slug}` } }
    : { title: "Topic not found" };
}

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

// The page itself doesn't await params anymore, so the route has an instant shell
export default function TopicPage({ params }: PageProps<"/topics/[slug]">) {
  return (
    <Suspense fallback={<p className="muted">Loading questions…</p>}>
      <Topic params={params} />
    </Suspense>
  );
}

async function Topic({ params }: { params: PageProps<"/topics/[slug]">["params"] }) {
  const { slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) notFound();
  const list = await getQuestions(slug);
  return (
    <>
      <h1>{topic.name}</h1>
      <Suspense fallback={<div className="card skel">Loading your notes…</div>}>
        <TopicNotes slug={slug} />
      </Suspense>
      <QuestionList questions={list} />
    </>
  );
}
