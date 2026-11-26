import { Suspense } from "react";
import Link from "next/link";
import { topics, getQuestions } from "@/lib/questions";
import { Streak } from "@/components/streak";
import { TopicSearch } from "@/components/topic-search";

export default async function Home() {
  const all = await getQuestions();
  const count = (slug: string) => all.filter((q) => q.topic === slug).length;
  return (
    <>
      <h1>Practise one question a day</h1>
      <Suspense fallback={<p className="streak muted">Loading your streak…</p>}>
        <Streak />
      </Suspense>
      <TopicSearch />
      <ul className="topics">
        {topics.map((t) => (
          <li key={t.slug}>
            <Link href={`/topics/${t.slug}`}>
              <b>{t.name}</b>
              <span>{t.blurb}</span>
              <em>{count(t.slug)} question{count(t.slug) === 1 ? "" : "s"}</em>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
