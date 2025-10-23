/* eslint-disable @typescript-eslint/no-explicit-any */
// import { NextResponse } from "next/server";

// export async function GET(req: Request) {
//     const { searchParams } = new URL(req.url);
//     const token = searchParams.get("token");

//     if (!token) return NextResponse.json({ success: false, message: "Missing token" });

//     // TODO: Replace with real token check in DB (Firestore/SQL)
//     const isValid = token.length > 10; // Example check
//     return NextResponse.json({ success: isValid });
// }












// src/api/verifyEmail/route.ts
import { NextResponse } from "next/server";
import admin from "@/server/firebaseAdmin";
import bcrypt from "bcryptjs";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const token = searchParams.get("token");

        if (!token)
            return NextResponse.json({ success: false, message: "Missing token" }, { status: 400 });

        const db = admin.firestore();
        const preUserDoc = await db.collection("preUsers").doc(token).get();

        if (!preUserDoc.exists) {
            return NextResponse.json({ success: false, message: "Invalid or expired token" }, { status: 400 });
        }

        const preUser = preUserDoc.data();

        if (!preUser) {
            return NextResponse.json({ success: false, message: "Pre-user data not found" }, { status: 400 });
        }

        // Hash the password before saving to Firestore (optional)
        const hashedPassword = await bcrypt.hash(preUser.password, 10);

        // 1️⃣ Create Firebase Auth user
        const userRecord = await admin.auth().createUser({
            email: preUser.email,
            password: preUser.password, // Firebase Auth handles plain password securely
            displayName: preUser.username,
        });

        // 2️⃣ Mark pre-user as verified
        await db.collection("preUsers").doc(token).update({ verified: true });

        // 3️⃣ Move user to permanent Firestore collection
        await db.collection("users").doc(userRecord.uid).set({
            email: preUser.email,
            username: preUser.username,
            password: hashedPassword, // store hashed password for reference
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        return NextResponse.json({ success: true, message: "Email verified and account created!" });
    } catch (err: any) {
        console.error("Verification error:", err);
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}
