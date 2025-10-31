import { Request, Response } from "express";
import Availability from "../models/Availability.js";

export const getAvailability = async (req: Request, res: Response) => {
    try {
        const { startDate, endDate } = req.query;
        if (!startDate || !endDate) return res.status(400).json({ error: "startDate and endDate required" });

        const start = String(startDate);
        const end = String(endDate);

        const availabilities = await Availability.find({
            date: { $gte: start, $lte: end }
        }).lean();

        res.json(availabilities);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch availability", error: err });
    }
};


