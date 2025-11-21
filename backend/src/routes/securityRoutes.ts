import express from "express";
import {
    getSecuritySettings,
    updateTwoFactor,
    updatePassword,
    logoutAllDevices,
    deleteAccount
} from "../controllers/securityController.js";

const router = express.Router();

router.get("/user/security", getSecuritySettings);
router.put("/user/security/twofactor", updateTwoFactor);
router.put("/user/security/password", updatePassword);
router.post("/user/security/logoutAll", logoutAllDevices);
router.delete("/user/security/delete", deleteAccount);

export default router;
