import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
    ChartData,
    ChartOptions,
    ScriptableContext,
  } from "chart.js";
  import { MatrixController, MatrixElement } from "chartjs-chart-matrix";
  import { Chart } from "react-chartjs-2";
  import type { ImpactMetric } from "../types/impact";
  
  ChartJS.register(
    MatrixController,
    MatrixElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend
  );
  
  interface Props {
    data: ImpactMetric[];
  }
  
  type MatrixPoint = { x: number; y: number; v: number };
  
  function ImpactHeatmap({ data }: Props) {
    const users = Array.from(new Set(data.map((d) => d.user)));
  
    const matrixData: MatrixPoint[] = data.map((item, index) => ({
      x: index,
      y: users.indexOf(item.user),
      v: item.impactScore,
    }));
  
    const chartData: ChartData<"matrix", MatrixPoint[], unknown> = {
      datasets: [
        {
          label: "Impact Heatmap",
          data: matrixData,
          width: () => 16,
          height: () => 16,
          backgroundColor: (ctx: ScriptableContext<"matrix">) => {
            const raw = ctx.raw as MatrixPoint;
            const intensity = Math.min(1, raw.v / 4);
            const baseHue = 315;
            const hue = baseHue - intensity * 25;
            const lightness = 55 + intensity * 12;
            const alpha = 0.18 + intensity * 0.55;
            return `hsla(${hue}, 80%, ${lightness}%, ${alpha})`;
          },
          borderWidth: 0,
        },
      ],
    };
  
    const options: ChartOptions<"matrix"> = {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 900,
      },
      scales: {
        x: {
          title: { display: true, text: "PR Index" },
          ticks: {
            autoSkip: true,
            maxRotation: 0,
            color: "rgba(255,255,255,0.8)",
          },
          grid: { color: "rgba(255,255,255,0.09)" },
        },
        y: {
          title: { display: true, text: "Contributor" },
          ticks: {
            color: "rgba(255,255,255,0.86)",
            callback(value) {
              const idx = Number(value);
              return users[idx] ?? "";
            },
          },
          grid: { color: "rgba(255,255,255,0.09)" },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title() {
              return "";
            },
            label(ctx) {
              const raw = ctx.raw as MatrixPoint;
              const userLabel = users[raw.y] ?? "";
              return `User: ${userLabel}, PR index: ${raw.x}, Impact: ${raw.v.toFixed(
                2
              )}`;
            },
          },
        },
      },
    };
  
    return <Chart type="matrix" data={chartData} options={options} />;
  }
  
  export default ImpactHeatmap;
  