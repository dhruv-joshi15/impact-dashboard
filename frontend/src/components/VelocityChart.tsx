import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface VelocityItem {
  repo: string;
  median_review_time: number;
  median_merge_time: number;
  stale_prs: number;
}

interface Props {
  data: VelocityItem[];
}

export default function VelocityChart({ data }: Props) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="repo" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="median_review_time" stroke="#000" />
          <Line type="monotone" dataKey="median_merge_time" stroke="#555" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
