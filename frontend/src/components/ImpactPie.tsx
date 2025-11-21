import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
import type { ImpactMetric } from "../types/impact";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  data: ImpactMetric[];
}

function ImpactPie({ data }: Props) {
  const grouped = data.reduce<Record<string, number>>((acc, item) => {
    acc[item.user] = (acc[item.user] ?? 0) + item.impactScore;
    return acc;
  }, {});

  const labels = Object.keys(grouped);
  const values = Object.values(grouped);

  const colors = labels.map((_, i) => {
    const light = 40 + (i % 5) * 8;
    return `hsl(260, 45%, ${light}%)`;
  });

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors,
        borderColor: "rgba(0,0,0,0.4)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    animation: { duration: 850 },
  };

  return <Pie data={chartData} options={options} />;
}

export default ImpactPie;
