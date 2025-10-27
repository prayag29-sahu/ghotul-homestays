import { Request, Response } from "express";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "data", "reviews.json");

// ✅ GET all reviews
export const getReviews = (req: Request, res: Response): void => {
    try {
        const data = fs.readFileSync(filePath, "utf-8");
        const reviews = JSON.parse(data);
        res.status(200).json({ success: true, reviews });
    } catch (error) {
        console.error("❌ Error reading reviews:", error);
        res.status(500).json({ success: false, error: "Cannot read reviews" });
    }
};

// ✅ POST new review
export const addReview = (req: Request, res: Response) => {
    try {
        const { name, rating, text, date, image } = req.body;

        if (!name || !rating || !text) {
            return res.status(400).json({ success: false, error: "Missing fields" });
        }

        const data = fs.readFileSync(filePath, "utf-8");
        const reviews = JSON.parse(data);

        const newReview = { name, rating, text, date, image };
        reviews.unshift(newReview);

        fs.writeFileSync(filePath, JSON.stringify(reviews, null, 2));
        return res.status(201).json({ success: true, reviews });
    } catch (error) {
        console.error("❌ Error saving review:", error);
        return res.status(500).json({ success: false, error: "Cannot save review" });
    }
};

