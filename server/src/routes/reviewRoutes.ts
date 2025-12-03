import express from "express";
import {
    addReview,
    editReview,
    deleteReview,
    toggleReviewApproval,
    getUserReviews,
    getPropertyReviews
} from "../controllers/reviewController";

const router = express.Router();

// User Actions
router.post("/add", addReview);
router.patch("/edit/:id", editReview);
router.delete("/delete/:id", deleteReview);

// Owner Actions
router.patch("/approve/:id", toggleReviewApproval);

// Fetch
router.get("/user", getUserReviews);
router.get("/property/:roomId", getPropertyReviews);

export default router;
