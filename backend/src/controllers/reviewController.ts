// import { Request, Response } from "express";
// import fs from "fs";
// import path from "path";

// const filePath = path.join(process.cwd(), "src", "data", "reviews.json");

// // ✅ GET all reviews
// export const getReviews = (req: Request, res: Response): void => {
//     try {
//         const data = fs.readFileSync(filePath, "utf-8");
//         const reviews = JSON.parse(data);
//         res.status(200).json({ success: true, reviews });
//     } catch (error) {
//         console.error("❌ Error reading reviews:", error);
//         res.status(500).json({ success: false, error: "Cannot read reviews" });
//     }
// };

// // ✅ POST new review
// export const addReview = (req: Request, res: Response) => {
//     try {
//         const { name, rating, text, date, image } = req.body;

//         if (!name || !rating || !text) {
//             return res.status(400).json({ success: false, error: "Missing fields" });
//         }

//         const data = fs.readFileSync(filePath, "utf-8");
//         const reviews = JSON.parse(data);

//         const newReview = { name, rating, text, date, image };
//         reviews.unshift(newReview);

//         fs.writeFileSync(filePath, JSON.stringify(reviews, null, 2));
//         return res.status(201).json({ success: true, reviews });
//     } catch (error) {
//         console.error("❌ Error saving review:", error);
//         return res.status(500).json({ success: false, error: "Cannot save review" });
//     }
// };






import { Request, Response } from "express";
import fs from "fs";
import path from "path";

interface Review {
    name: string;
    rating: number;
    text: string;
    date: string;
    image?: string;
}

const filePath = path.join(process.cwd(), "src", "data", "reviews.json");

// 🔥 Ensure file exists
function ensureFile() {
    if (!fs.existsSync(filePath)) {
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(filePath, "[]");
    }
}

// 📌 READ JSON SAFE
function readJSON(): Review[] {
    ensureFile();
    const raw = fs.readFileSync(filePath, "utf-8");
    try {
        return JSON.parse(raw);
    } catch (e) {
        console.error("Invalid JSON detected, resetting file.");
        fs.writeFileSync(filePath, "[]");
        return [];
    }
}

// 📌 WRITE JSON SAFE
function writeJSON(data: Review[]) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

/* ===========================
   GET ALL REVIEWS
=========================== */
export const getReviews = (req: Request, res: Response): void => {
    try {
        const reviews = readJSON();
        res.status(200).json({ success: true, reviews });
    } catch (error) {
        console.error("❌ Error reading reviews:", error);
        res.status(500).json({ success: false, error: "Cannot read reviews" });
    }
};

/* ===========================
   ADD NEW REVIEW
=========================== */
export const addReview = (req: Request, res: Response) => {
    try {
        const { name, rating, text, date, image } = req.body;

        // Validation
        if (!name || !rating || !text) {
            return res.status(400).json({
                success: false,
                error: "Missing fields: name, rating, text required",
            });
        }

        const reviews = readJSON();

        const newReview: Review = {
            name,
            rating: Number(rating),
            text,
            date: date || new Date().toISOString(),
            image: image || "",
        };

        reviews.unshift(newReview);
        writeJSON(reviews);

        return res.status(201).json({
            success: true,
            message: "Review added successfully",
            review: newReview,
        });

    } catch (error) {
        console.error("❌ Error saving review:", error);
        return res.status(500).json({ success: false, error: "Cannot save review" });
    }
};
