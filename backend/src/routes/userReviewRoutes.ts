import express from "express";
import {
    getUserReviews,
    createReview,
    updateReview,
    deleteReview
} from "../controllers/userReviewController.js";

const router = express.Router();

router.get("/user/reviews", getUserReviews);
router.post("/user/reviews", createReview);
router.put("/user/reviews/:id", updateReview);
router.delete("/user/reviews/:id", deleteReview);

export default router;
