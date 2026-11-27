"use client";

import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";

// A teammate's chart: nice, interactive... and a big client dependency
export function ActivityChart({ weeks }: { weeks: { week: string; solved: number }[] }) {
  return (
    <div style={{ height: 160 }}>
      <ResponsiveContainer>
        <AreaChart data={weeks}>
          <XAxis dataKey="week" fontSize={11} />
          <Tooltip />
          <Area dataKey="solved" stroke="#15803d" fill="#bbf7d0" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
