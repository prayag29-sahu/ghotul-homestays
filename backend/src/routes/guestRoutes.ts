import express from "express";
import { getAllGuests, getGuestDetails } from "../controllers/guestController.js";

const router = express.Router();

router.get("/guests/all", getAllGuests);
router.get("/guests/:id", getGuestDetails);

export default router;
