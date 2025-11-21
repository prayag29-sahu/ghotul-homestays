import express from "express";
import { getUserDashboardOverview } from "../controllers/dashboardOverviewController.js";

const router = express.Router();

router.get("/user/dashboard/overview", getUserDashboardOverview);

export default router;
