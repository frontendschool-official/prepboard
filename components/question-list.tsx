"use client";

import { useState } from "react";
import hljs from "highlight.js";
import type { Question } from "@/lib/questions";

export function QuestionList({ questions }: { questions: Question[] }) {
  const [saved, setSaved] = useState<number[]>([]);
  const toggle = (id: number) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <ol className="qs">
      {questions.map((q) => (
        <li key={q.id}>
          <div className="qrow">
            <span>{q.title} <span className={`lvl ${q.level}`}>{q.level}</span></span>
            <button className="bm" onClick={() => toggle(q.id)}>
              {saved.includes(q.id) ? "★ Saved" : "☆ Save"}
            </button>
          </div>
          {q.code && (
            <pre className="snippet"><code dangerouslySetInnerHTML={{ __html: hljs.highlightAuto(q.code).value }} /></pre>
          )}
        </li>
      ))}
    </ol>
  );
}
