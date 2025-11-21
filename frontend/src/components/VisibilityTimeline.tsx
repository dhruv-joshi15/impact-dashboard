import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

interface CommitItem {
  date: string;
}

interface PRItem {
  created_at: string;
}

interface VisibilityItem {
  repo: string;
  commits: CommitItem[];
  prs: PRItem[];
}

interface Props {
  data: VisibilityItem[];
}

export default function VisibilityTimeline({ data }: Props) {
  const timeline: { date: string; commits: number; prs: number }[] = [];

  data.forEach((repoItem) => {
    repoItem.commits.forEach((c) => {
      const existing = timeline.find((t) => t.date === c.date);
      if (existing) existing.commits += 1;
      else timeline.push({ date: c.date, commits: 1, prs: 0 });
    });

    repoItem.prs.forEach((p) => {
      const d = p.created_at.slice(0, 10);
      const existing = timeline.find((t) => t.date === d);
      if (existing) existing.prs += 1;
      else timeline.push({ date: d, commits: 0, prs: 1 });
    });
  });

  timeline.sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={timeline}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="commits" stroke="#000" />
          <Line type="monotone" dataKey="prs" stroke="#888" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
