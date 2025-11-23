import express from "express";
import { addReview, getUserReviews, getPropertyReviews } from "../controllers/reviewController.js";

const router = express.Router();

router.post("/add", addReview);
router.get("/user", getUserReviews);
router.get("/property/:roomId", getPropertyReviews);

export default router;
