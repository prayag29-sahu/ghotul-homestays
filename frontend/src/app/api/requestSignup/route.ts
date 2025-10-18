/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/api/requestSignup/route.ts
import { NextResponse } from "next/server";
import admin from "@/server/firebaseAdmin";
import { sendEmail } from "@/lib/brevo";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, name, password } = body ?? {};

        if (!email || !password) {
            return NextResponse.json({ success: false, error: "Missing email or password" }, { status: 400 });
        }

        // Basic validation
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return NextResponse.json({ success: false, error: "Invalid email format" }, { status: 400 });
        }

        // Check if an Auth user already exists
        try {
            const existing = await admin.auth().getUserByEmail(email);
            if (existing) {
                return NextResponse.json({ success: false, error: "Email is already registered. Please log in." }, { status: 400 });
            }
        } catch (err: any) {
            // getUserByEmail throws if not found — ignore that
            if (err.code && err.code !== "auth/user-not-found") {
                console.error("Error checking existing user:", err);
                return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
            }
        }

        // Create disabled auth user (so they can't log in yet)
        const userRecord = await admin.auth().createUser({
            email,
            password,
            displayName: name || undefined,
            disabled: true, // IMPORTANT: disabled until they verify
        });

        // Generate token and save to signupRequests collection (server-side)
        const token = randomUUID(); // Node >=18
        const db = admin.firestore();
        const tokenDocRef = db.collection("signupRequests").doc(token);
        const now = admin.firestore.FieldValue.serverTimestamp();
        const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 hours
        await tokenDocRef.set({
            uid: userRecord.uid,
            email,
            name: name || "",
            createdAt: now,
            expiresAt: admin.firestore.Timestamp.fromDate(expiresAt),
        });

        // Build verification link
        const base = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotul-homestays-demo.vercel.app/";
        const verificationLink = `${base}/verify?token=${token}`;

        // Send Brevo email (transactional)
        const subject = "Verify your email for Ghotul Homestays";
        const html = `
      <p>Hello ${name || "Guest"},</p>
      <p>Click the button below to verify your email and activate your account:</p>
      <p><a href="${verificationLink}" style="display:inline-block;padding:10px 16px;background:#0d6efd;color:#fff;border-radius:6px;text-decoration:none;">Verify Email</a></p>
      <p>If you did not request this, you can ignore this email.</p>
    `;

        await sendEmail(email, name || "User", subject, html);

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("requestSignup error:", error);
        return NextResponse.json({ success: false, error: error.message || "Internal server error" }, { status: 500 });
    }
}
