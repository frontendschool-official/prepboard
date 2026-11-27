// Server Component: the same chart as plain SVG. Zero client JavaScript.
export function ActivityChart({ weeks }: { weeks: { week: string; solved: number }[] }) {
  const W = 600, H = 140, max = Math.max(...weeks.map((w) => w.solved), 1);
  const x = (i: number) => (i / (weeks.length - 1)) * W;
  const y = (v: number) => H - 20 - (v / max) * (H - 30);
  const line = weeks.map((w, i) => `${x(i)},${y(w.solved)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Questions solved per week">
      <polygon points={`0,${H - 20} ${line} ${W},${H - 20}`} fill="#bbf7d0" />
      <polyline points={line} fill="none" stroke="#15803d" strokeWidth="2" />
      {weeks.map((w, i) => (
        <g key={w.week}>
          <circle cx={x(i)} cy={y(w.solved)} r="3" fill="#15803d"><title>{`${w.week}: ${w.solved} solved`}</title></circle>
          <text x={x(i)} y={H - 4} fontSize="11" textAnchor="middle" fill="#78716c">{w.week}</text>
        </g>
      ))}
    </svg>
  );
}
