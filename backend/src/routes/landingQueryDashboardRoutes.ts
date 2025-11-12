// backend/src/routes/landingQueryRoutes.ts
import express from "express";
import { handleLandingQuery, getAllInquiries } from "../controllers/landingQueryDashboardController.js";

const router = express.Router();

router.post("/", handleLandingQuery);
router.get("/", getAllInquiries);

export default router;
