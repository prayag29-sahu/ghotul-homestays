import express from "express";
import { dashboardOverview } from "../controllers/dashboardOverviewController.js";

const router = express.Router();

router.get("/user/dashboard/overview", dashboardOverview);

export default router;
