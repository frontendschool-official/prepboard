import { Suspense } from "react";
import { getSession, getAttempts, getComments, getRelated, getStatsFor } from "@/lib/db";
import { Discussion } from "./discussion";

// Final version: each widget fetches what it needs, inside its own boundary
export function QuestionExtras({ id, topic }: { id: number; topic: string }) {
  const comments = getComments(id); // start now, don't await
  return (
    <div className="extras">
      <Suspense fallback={<div className="card skel">Loading your attempts…</div>}>
        <Attempts id={id} />
      </Suspense>
      <Suspense fallback={<div className="card skel">Loading stats…</div>}>
        <Everyone id={id} />
      </Suspense>
      <Suspense fallback={<div className="card skel">Loading discussion…</div>}>
        <Discussion comments={comments} />
      </Suspense>
      <Suspense fallback={<div className="card skel">Loading related…</div>}>
        <Related topic={topic} />
      </Suspense>
    </div>
  );
}

async function Attempts({ id }: { id: number }) {
  const session = await getSession();
  const attempts = await getAttempts(session.user, id); // depends on the session
  return <div className="card"><h2>{session.name}'s attempts</h2><ul>{attempts.map((a) => <li key={a.at}>{a.at}: {a.result}</li>)}</ul></div>;
}

async function Everyone({ id }: { id: number }) {
  const stats = await getStatsFor(id);
  return <div className="card"><h2>Everyone</h2><p>{stats.attempts.toLocaleString("en-IN")} attempts · {Math.round(stats.solveRate * 100)}% solved</p></div>;
}

async function Related({ topic }: { topic: string }) {
  const related = await getRelated(topic);
  return <div className="card"><h2>Related</h2><ul>{related.map((r) => <li key={r}>{r}</li>)}</ul></div>;
}
