import { useEffect, useState } from "react";
import api from "./api";
import "./App.css";

import ImpactScoreBar from "./components/ImpactScoreBar";
import ImpactScoreLine from "./components/ImpactScoreLine";
import ImpactPie from "./components/ImpactPie";
import ImpactRadar from "./components/ImpactRadar";
import ImpactHeatmap from "./components/ImpactHeatmap";
import type { ImpactMetric } from "./types/impact";

import { Chart as ChartJS } from "chart.js";

ChartJS.defaults.color = "rgba(255,255,255,0.78)";
ChartJS.defaults.borderColor = "rgba(255,255,255,0.14)";
ChartJS.defaults.scale = ChartJS.defaults.scale || {};
if (ChartJS.defaults.scale) {
  ChartJS.defaults.scale.grid = ChartJS.defaults.scale.grid || {};
  ChartJS.defaults.scale.grid.color = "rgba(255,255,255,0.12)";
}
ChartJS.defaults.plugins.legend = ChartJS.defaults.plugins.legend || {};
ChartJS.defaults.plugins.legend.labels = ChartJS.defaults.plugins.legend.labels || {};
ChartJS.defaults.plugins.legend.labels.color = "rgba(255,255,255,0.88)";
ChartJS.defaults.plugins.tooltip = ChartJS.defaults.plugins.tooltip || {};
ChartJS.defaults.plugins.tooltip.backgroundColor = "rgba(18,18,22,0.96)";
ChartJS.defaults.plugins.tooltip.titleColor = "#ffffff";
ChartJS.defaults.plugins.tooltip.bodyColor = "#f5f5f5";
ChartJS.defaults.font = ChartJS.defaults.font || {};
ChartJS.defaults.font.family = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

function computeImpactSummary(data: ImpactMetric[]) {
  const totalPRs = data.length;
  const totalImpactScore = data.reduce((s, i) => s + i.impactScore, 0);
  const avgImpactScore = totalPRs ? totalImpactScore / totalPRs : 0;

  const byUser: Record<string, number> = {};
  for (const i of data) {
    byUser[i.user] = (byUser[i.user] || 0) + i.impactScore;
  }

  let topContributor: string | null = null;
  let topImpact = 0;
  Object.entries(byUser).forEach(([user, impact]) => {
    if (impact > topImpact) {
      topImpact = impact;
      topContributor = user;
    }
  });

  return {
    totalPRs,
    totalImpactScore,
    avgImpactScore,
    topContributor,
    topImpact,
  };
}

function App() {
  const [repo, setRepo] = useState("");
  const [since, setSince] = useState("");
  const [impact, setImpact] = useState<ImpactMetric[] | null>(null);
  const [velocity, setVelocity] = useState<JsonValue | null>(null);
  const [workload, setWorkload] = useState<JsonValue | null>(null);
  const [visibility, setVisibility] = useState<JsonValue | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cursor = document.getElementById("cursor-light");
    const move = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = e.clientX - 300 + "px";
        cursor.style.top = e.clientY - 300 + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const fetchMetrics = async () => {
    if (!repo || !since) return;
    const payload = { repos: [repo], since };

    try {
      setIsLoading(true);
      setError(null);

      const imp = await api.post<ImpactMetric[]>("/metrics/impact", payload);
      setImpact(imp.data);

      const vel = await api.post<JsonValue>("/metrics/velocity", payload);
      setVelocity(vel.data);

      const wor = await api.post<JsonValue>("/metrics/workload", payload);
      setWorkload(wor.data);

      const vis = await api.post<JsonValue>("/metrics/visibility", payload);
      setVisibility(vis.data);
    } catch {
      setError("Failed to fetch metrics");
    } finally {
      setIsLoading(false);
    }
  };

  const summary = impact ? computeImpactSummary(impact) : null;

  return (
    <>
      <div className="parallax-bg">
        <div className="blob"></div>
        <div className="blob2"></div>
        <div id="cursor-light" className="cursor-light"></div>
      </div>

      <div className="dashboard-container">
        <h1>Dashboard</h1>

        <div className="form-flex">
          <input
            className="input"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
            placeholder="owner/repo"
          />
          <input
            className="input"
            type="date"
            value={since}
            onChange={(e) => setSince(e.target.value)}
          />
          <button className="button" onClick={fetchMetrics} disabled={isLoading}>
            {isLoading ? "Loading..." : "Fetch Data"}
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}

        <div className="card">
          <h2>Impact Metrics</h2>

          {!impact && !isLoading && <p className="muted-text">No data yet.</p>}
          {isLoading && !impact && <p className="muted-text">Loading...</p>}

          {impact && summary && (
            <>
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="summary-label">Total PRs</span>
                  <span className="summary-value">{summary.totalPRs}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Total Impact</span>
                  <span className="summary-value">
                    {summary.totalImpactScore.toFixed(2)}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Avg Impact / PR</span>
                  <span className="summary-value">
                    {summary.avgImpactScore.toFixed(2)}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Top Contributor</span>
                  <span className="summary-value">
                    {summary.topContributor}
                  </span>
                  <span className="summary-sub">
                    {summary.topImpact.toFixed(2)} impact
                  </span>
                </div>
              </div>

              <div className="impact-chart-grid">
                <div className="chart-card">
                  <h3 className="chart-title">Impact per PR</h3>
                  <ImpactScoreBar data={impact} />
                </div>

                <div className="chart-card">
                  <h3 className="chart-title">Impact by Contributor</h3>
                  <ImpactPie data={impact} />
                </div>

                <div className="chart-card">
                  <h3 className="chart-title">Impact Trend</h3>
                  <ImpactScoreLine data={impact} />
                </div>

                <div className="chart-card">
                  <h3 className="chart-title">Code Activity</h3>
                  <ImpactRadar data={impact} />
                </div>

                <div className="chart-card chart-wide">
                  <h3 className="chart-title">Impact Heatmap</h3>
                  <ImpactHeatmap data={impact} />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="card">
          <h2>Velocity</h2>
          {!velocity && <p className="muted-text">No data</p>}
          {velocity && <pre>{JSON.stringify(velocity, null, 2)}</pre>}
        </div>

        <div className="card">
          <h2>Workload</h2>
          {!workload && <p className="muted-text">No data</p>}
          {workload && <pre>{JSON.stringify(workload, null, 2)}</pre>}
        </div>

        <div className="card">
          <h2>Visibility</h2>
          {!visibility && <p className="muted-text">No data</p>}
          {visibility && <pre>{JSON.stringify(visibility, null, 2)}</pre>}
        </div>
      </div>
    </>
  );
}

export default App;
