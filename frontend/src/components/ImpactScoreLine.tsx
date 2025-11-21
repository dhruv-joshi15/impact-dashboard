import {
    Chart as ChartJS,
    LineElement,
    PointElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
  } from "chart.js";
  import { Line } from "react-chartjs-2";
  import type { ImpactMetric } from "../types/impact";
  
  ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);
  
  interface Props {
    data: ImpactMetric[];
  }
  
  function ImpactScoreLine({ data }: Props) {
    const sorted = [...data].sort((a, b) => a.number - b.number);
  
    const labels = sorted.map((d) => `#${d.number}`);
    const values = sorted.map((d) => d.impactScore);
  
    const chartData = {
      labels,
      datasets: [
        {
          label: "Impact Score",
          data: values,
          borderColor: "rgba(200, 200, 255, 0.9)",
          backgroundColor: "rgba(200,200,255,0.15)",
          pointBackgroundColor: "#ffffff",
          pointRadius: 3,
          pointHoverRadius: 5,
          borderWidth: 2,
          tension: 0.25,
          fill: true,
        },
      ],
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800 },
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: "rgba(255,255,255,0.05)" } },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(255,255,255,0.12)" },
        },
      },
    };
  
    return <Line data={chartData} options={options} />;
  }
  
  export default ImpactScoreLine;
  