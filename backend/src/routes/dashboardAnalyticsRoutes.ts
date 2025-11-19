import express from "express";
import { getAnalyticsStats } from "../controllers/dashboardAnalyticsController.js";

const router = express.Router();

router.get("/dashboard/analytics", getAnalyticsStats);

export default router;
