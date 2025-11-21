import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
  } from "chart.js";
  import { Bar } from "react-chartjs-2";
  import type { ImpactMetric } from "../types/impact";
  
  ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);
  
  interface Props {
    data: ImpactMetric[];
  }
  
  function ImpactScoreBar({ data }: Props) {
    const labels = data.map((d) => `#${d.number}`);
    const values = data.map((d) => d.impactScore);
  
    const chartData = {
      labels,
      datasets: [
        {
          label: "Impact",
          data: values,
          backgroundColor: "rgba(160, 160, 255, 0.45)",
          borderColor: "rgba(200, 200, 255, 0.9)",
          borderWidth: 1.2,
          borderRadius: 4,
          hoverBackgroundColor: "rgba(200, 200, 255, 0.8)",
        },
      ],
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800 },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx: any) {
              return `Impact: ${ctx.parsed.y}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: "rgba(255,255,255,0.05)" },
          ticks: { maxRotation: 45, minRotation: 0, autoSkip: true },
        },
        y: {
          beginAtZero: true,
          grid: { color: "rgba(255,255,255,0.12)" },
        },
      },
    };
  
    return <Bar data={chartData} options={options} />;
  }
  
  export default ImpactScoreBar;
  