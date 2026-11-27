import hljs from "highlight.js";
import { notFound } from "next/navigation";
import { getQuestion, topics } from "@/lib/questions";
import { BookmarkButton } from "./bookmark-button";
import { AskedOn } from "./asked-on";

export async function QuestionDetail({ id }: { id: number }) {
  const q = await getQuestion(id);
  if (!q) notFound();
  const topic = topics.find((t) => t.slug === q.topic);
  return (
    <article className="detail">
      <p className="crumb">{topic?.name} · <span className={`lvl ${q.level}`}>{q.level}</span></p>
      <h1>{q.title}</h1>
      <AskedOn iso={`2026-11-${String(10 + q.id).padStart(2, "0")}T21:00:00Z`} />
      {q.code && (
        <pre className="snippet"><code dangerouslySetInnerHTML={{ __html: hljs.highlightAuto(q.code).value }} /></pre>
      )}
      <BookmarkButton id={q.id} />
    </article>
  );
}
