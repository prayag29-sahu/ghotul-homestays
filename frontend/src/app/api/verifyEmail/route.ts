
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) return NextResponse.json({ success: false, message: "Missing token" });

    // TODO: Replace with real token check in DB (Firestore/SQL)
    const isValid = token.length > 10; // Example check
    return NextResponse.json({ success: isValid });
}








