import express from "express";
import { getMonthlyRevenue } from "../controllers/revenueController.js";

const router = express.Router();

router.get("/dashboard/revenue", getMonthlyRevenue);

export default router;
