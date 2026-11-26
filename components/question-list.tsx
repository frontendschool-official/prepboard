import Link from "next/link";
import hljs from "highlight.js";
import type { Question } from "@/lib/questions";
import { BookmarkButton } from "./bookmark-button";
import { Collapsible } from "./collapsible";

// Server Component: highlight.js runs here and never reaches the browser
export function QuestionList({ questions }: { questions: Question[] }) {
  return (
    <ol className="qs">
      {questions.map((q) => (
        <li key={q.id}>
          <div className="qrow">
            <span><Link href={`/q/${q.id}`}>{q.title}</Link> <span className={`lvl ${q.level}`}>{q.level}</span></span>
            <BookmarkButton id={q.id} />
          </div>
          {q.code && (
            <Collapsible label="code">
              <pre className="snippet"><code dangerouslySetInnerHTML={{ __html: hljs.highlightAuto(q.code).value }} /></pre>
            </Collapsible>
          )}
        </li>
      ))}
    </ol>
  );
}
