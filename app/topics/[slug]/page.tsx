import { notFound } from "next/navigation";
import { topics, getQuestions } from "@/lib/questions";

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
      <ol className="qs">
        {list.map((q) => (
          <li key={q.id}>
            {q.title} <span className={`lvl ${q.level}`}>{q.level}</span>
          </li>
        ))}
      </ol>
    </>
  );
}
