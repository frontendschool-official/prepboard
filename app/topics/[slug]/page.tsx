import { notFound } from "next/navigation";
import { topics, getQuestions } from "@/lib/questions";
import { QuestionList } from "@/components/question-list";

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export default async function TopicPage({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) notFound();
  const list = await getQuestions(slug);
  return (
    <>
      <h1>{topic.name}</h1>
      <QuestionList questions={list} />
    </>
  );
}
