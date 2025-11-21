import express from "express";
import { getUserProfile, updateUserProfile } from "../controllers/userProfileController.js";

const router = express.Router();

router.get("/user/profile", getUserProfile);
router.put("/user/profile/update", updateUserProfile);

export default router;
