import express from "express";
import multer from "multer";
import {
    getOwnerProfile,
    updateOwnerProfile,
    changePassword,
    uploadAvatar,
} from "../controllers/ownerController.js";

const router = express.Router();

// Upload config
const upload = multer({ dest: "uploads/" });

router.get("/owner/profile", getOwnerProfile);
router.patch("/owner/profile/update", updateOwnerProfile);
router.patch("/owner/change-password", changePassword);
router.post("/owner/upload-avatar", upload.single("avatar"), uploadAvatar);

export default router;
