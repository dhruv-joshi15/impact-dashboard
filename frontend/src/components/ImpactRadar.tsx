import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
  } from "chart.js";
  import { Radar } from "react-chartjs-2";
  import type { ImpactMetric } from "../types/impact";
  
  ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);
  
  interface Props {
    data: ImpactMetric[];
  }
  
  function ImpactRadar({ data }: Props) {
    const totals = data.reduce(
      (acc, item) => {
        acc.additions += item.additions;
        acc.deletions += item.deletions;
        acc.comments += item.comments;
        acc.reviews += item.review_comments;
        return acc;
      },
      { additions: 0, deletions: 0, comments: 0, reviews: 0 }
    );
  
    const chartData = {
      labels: ["Additions", "Deletions", "Comments", "Reviews"],
      datasets: [
        {
          data: [
            totals.additions,
            totals.deletions,
            totals.comments,
            totals.reviews,
          ],
          borderColor: "rgba(200,200,255,0.85)",
          backgroundColor: "rgba(200,200,255,0.16)",
          pointBackgroundColor: "#ffffff",
          borderWidth: 2,
          fill: true,
        },
      ],
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 850 },
      plugins: { legend: { display: false } },
      scales: {
        r: {
          grid: { color: "rgba(255,255,255,0.15)" },
          angleLines: { color: "rgba(255,255,255,0.15)" },
          pointLabels: { color: "rgba(255,255,255,0.85)" },
          ticks: { display: false },
        },
      },
    };
  
    return <Radar data={chartData} options={options} />;
  }
  
  export default ImpactRadar;
  