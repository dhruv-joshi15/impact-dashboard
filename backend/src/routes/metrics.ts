import express from "express";
import { computeImpact } from "../services/impactService";
import { computeVelocity } from "../services/velocityService";
import { computeWorkload } from "../services/workloadService";
import { computeVisibility } from "../services/visibilityService";

const router = express.Router();

router.post("/impact", async (req, res) => {
  try {
    const { repos, since } = req.body;
    const data = await computeImpact(repos, since);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Impact metric error" });
  }
});

router.post("/velocity", async (req, res) => {
  try {
    const { repos, since } = req.body;
    const data = await computeVelocity(repos, since);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Velocity metric error" });
  }
});

router.post("/workload", async (req, res) => {
  try {
    const { repos, since } = req.body;
    const data = await computeWorkload(repos, since);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Workload metric error" });
  }
});

router.post("/visibility", async (req, res) => {
  try {
    const { repos, since } = req.body;
    const data = await computeVisibility(repos, since);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Visibility metric error" });
  }
});

export default router;
