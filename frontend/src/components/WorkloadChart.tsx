import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface WorkloadItem {
  contributor: string;
  additions: number;
  deletions: number;
  commits: number;
  prs: number;
}

interface Props {
  data: WorkloadItem[];
}

export default function WorkloadChart({ data }: Props) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="contributor" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="commits" fill="#000" />
          <Bar dataKey="prs" fill="#666" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
