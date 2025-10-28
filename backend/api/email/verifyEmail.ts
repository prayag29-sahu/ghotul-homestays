import { db } from "../../src/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json({ success: false, message: "Missing token" }, { status: 400 });
    }

    // Find user by token
    const userRef = doc(db, "users", token);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      return NextResponse.json({ success: false, message: "Invalid or expired token" }, { status: 404 });
    }

    await updateDoc(userRef, { verified: true });

    return NextResponse.redirect("https://ghotulstays.com/verify-success");
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
