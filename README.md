## Impact Dashboard

A full-stack analytics dashboard that visualizes engineering impact across GitHub repositories.
It provides insights into contributions, pull request activity, review load, velocity, and author-level patterns using clean, modern data visualizations.

This project was built as part of a technical assignment, and includes both backend metric computation and a polished frontend dashboard.

Features
Backend Metrics

The backend aggregates and scores repository activity using the GitHub API.

It exposes four core endpoints:

## Impact
Calculates per-PR and per-contributor impact based on additions, deletions, comments, and review activity.

## Velocity
Computes cycle times, open vs. merged durations, and temporal contribution patterns.

## Workload
Aggregates reviewer and author workloads across PRs.

## Visibility
Analyzes comment activity, review frequency, and participation patterns.


All endpoints accept: 

POST /metrics/<type>
{
  "repos": ["owner/name"],
  "since": "YYYY-MM-DD"
}


Frontend Dashboard

A modern, aesthetic dashboard built with React + Chart.js, featuring:

Impact summary tiles
Impact per PR (bar chart)
Impact by contributor (donut chart)
Trend analysis (line chart)
Code activity (radar chart)
Impact heatmap (scatter/heat style)
Smooth animations and subtle glass UI
Dynamic resizing and stable rendering
Supports large repositories like:
## vercel/next.js
## facebook/react

All charts share a unified color palette for consistency and readability.


## Tech Stack

## Backend- 
Node.js
Express
GitHub REST API
Custom scoring logic

## Frontend
React (Vite)
Chart.js + react-chartjs-2
Modern CSS with glassmorphism
TypeScript


## Setup

Backend -

cd backend
npm install
npm run dev


Backend runs on: http://localhost:5001

Frontend -

cd frontend
npm install
npm run dev

Frontend runs on: http://localhost:5173

## Folder Structure -

backend/
  routes/
  services/
  utils/
  index.ts

frontend/
  src/
    components/
    assets/
    types/
  App.tsx
  App.css


## Notes

The dashboard is designed for the first 50 PRs after the given date range to ensure consistent comparison across repositories.
All charts are optimized for performance and stable rendering, even on larger datasets.


## Conclusion

The project demonstrates the full flow from data aggregation to interactive visualization, with emphasis on clarity, accuracy, aesthetics, and performance.