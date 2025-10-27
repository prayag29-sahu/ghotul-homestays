/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/api/verifySignup/route.ts
import { NextResponse } from "next/server";
import admin from "../../server/firebaseAdmin";

export async function POST(req: Request) {
    try {
        const { token } = await req.json();

        if (!token) {
            return NextResponse.json({ success: false, error: "Missing token" }, { status: 400 });
        }

        const db = admin.firestore();
        const tokenDocRef = db.collection("signupRequests").doc(token);
        const tokenSnap = await tokenDocRef.get();

        if (!tokenSnap.exists) {
            return NextResponse.json({ success: false, error: "Invalid or expired token" }, { status: 400 });
        }

        const data = tokenSnap.data();
        if (!data || !data.uid || !data.email) {
            return NextResponse.json({ success: false, error: "Invalid token data" }, { status: 400 });
        }

        // Optional: check expiry
        const expiresAt = data.expiresAt;
        if (expiresAt && expiresAt.toDate && expiresAt.toDate() < new Date()) {
            await tokenDocRef.delete().catch(() => { });
            return NextResponse.json({ success: false, error: "Token expired" }, { status: 400 });
        }

        const uid = data.uid;
        const email = data.email;
        const name = data.name || "";

        // 1) enable user and set emailVerified
        await admin.auth().updateUser(uid, { disabled: false, emailVerified: true });

        // 2) create user's Firestore doc (canonical users collection)
        await db.collection("users").doc(uid).set({
            uid,
            email,
            name,
            verified: true,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        }, { merge: true });

        // 3) delete the signupRequests doc (single-use)
        await tokenDocRef.delete();

        return NextResponse.json({ success: true });
    } catch (err: any) {
        console.error("verifySignup error:", err);
        return NextResponse.json({ success: false, error: err.message || "Internal server error" }, { status: 500 });
    }
}
