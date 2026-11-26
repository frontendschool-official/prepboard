export function StatsView({ s }: { s: { solved: number; streak: number; accuracy: number } }) {
  return (
    <div className="card stats">
      <div><b>{s.solved}</b><span>solved</span></div>
      <div><b>{s.streak}</b><span>day streak</span></div>
      <div><b>{Math.round(s.accuracy * 100)}%</b><span>accuracy</span></div>
    </div>
  );
}
export function ActivityView({ days }: { days: number[] }) {
  return <div className="card"><h2>Last 12 weeks</h2><div className="heat">{days.map((d, i) => <i key={i} className={`h${d}`} />)}</div></div>;
}
export function RecsView({ recs }: { recs: string[] }) {
  return <div className="card"><h2>Practise next</h2><ul>{recs.map((r) => <li key={r}>{r}</li>)}</ul></div>;
}
