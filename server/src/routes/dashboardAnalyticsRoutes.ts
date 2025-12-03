// backend/src/routes/dashboardAnalyticsRoutes.ts
import express from "express";
import { getDashboardAnalytics } from "../controllers/dashboardAnalyticsController";

const router = express.Router();

router.get("/analytics", getDashboardAnalytics);

export default router;
