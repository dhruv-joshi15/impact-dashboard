import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface ImpactItem {
  contributor: string;
  merged_prs: number;
  reviews: number;
  impact_score: number;
}

interface Props {
  data: ImpactItem[];
}

export default function ImpactChart({ data }: Props) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="contributor" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="impact_score" fill="#000" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
