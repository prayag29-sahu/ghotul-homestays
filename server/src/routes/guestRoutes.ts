import express from "express";
import { getAllGuests, getGuestDetails } from "../controllers/guestController";

const router = express.Router();

router.get("/all", getAllGuests);
router.get("/:email", getGuestDetails);

export default router;
