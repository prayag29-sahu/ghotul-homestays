import express from "express";
import { getDashboardSummary } from "../controllers/dashboardController.js";

const router = express.Router();

// ⭐ Correct way
router.get("/dashboard/summary", getDashboardSummary);

export default router;      // <-- this is IMPORTANT
