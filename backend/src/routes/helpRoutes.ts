import express from "express";
import { createTicket } from "../controllers/helpController.js";

const router = express.Router();

router.post("/user/help/ticket", createTicket);

export default router;
