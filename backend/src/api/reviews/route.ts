import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Path to the JSON file
const filePath = path.join(process.cwd(), "data", "reviews.json");

// ✅ GET: return all reviews
export async function GET() {
    try {
        const data = fs.readFileSync(filePath, "utf-8");
        const reviews = JSON.parse(data);
        return NextResponse.json({ success: true, reviews });
    } catch (error) {
        console.error("❌ Error reading reviews:", error);
        return NextResponse.json({ success: false, error: "Cannot read reviews" });
    }
}

// ✅ POST: add a new review
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, rating, text, date, image } = body;

        if (!name || !rating || !text) {
            return NextResponse.json({ success: false, error: "Missing fields" });
        }

        const data = fs.readFileSync(filePath, "utf-8");
        const reviews = JSON.parse(data);

        const newReview = { name, rating, text, date, image };
        reviews.unshift(newReview); // add new review at top

        fs.writeFileSync(filePath, JSON.stringify(reviews, null, 2));

        return NextResponse.json({ success: true, reviews });
    } catch (error) {
        console.error("❌ Error saving review:", error);
        return NextResponse.json({ success: false, error: "Cannot save review" });
    }
}
