import { getStats, getActivity, getRecommendations } from "@/lib/progress";
import { ActivityChart } from "./activity-chart";

export async function Stats() {
  const s = await getStats();
  return (
    <div className="card stats">
      <div><b>{s.solved}</b><span>solved</span></div>
      <div><b>{s.streak}</b><span>day streak</span></div>
      <div><b>{Math.round(s.accuracy * 100)}%</b><span>accuracy</span></div>
    </div>
  );
}

export async function Activity() {
  const days = await getActivity();
  return (
    <div className="card">
      <h2>Last 12 weeks</h2>
      <ActivityChart weeks={Array.from({ length: 12 }, (_, w) => ({ week: `W${w + 1}`, solved: days.slice(w * 7, w * 7 + 7).reduce((a, b) => a + b, 0) }))} />
    </div>
  );
}

export async function Recommendations() {
  const recs = await getRecommendations();
  return (
    <div className="card">
      <h2>Practise next</h2>
      <ul>{recs.map((r) => <li key={r}>{r}</li>)}</ul>
    </div>
  );
}

export function Skeleton({ label, h = 90 }: { label: string; h?: number }) {
  return <div className="card skel" style={{ height: h }}>{label}</div>;
}
