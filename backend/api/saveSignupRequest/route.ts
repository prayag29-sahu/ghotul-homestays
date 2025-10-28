import { NextResponse } from "next/server";
import admin from "../../src/config/firebaseAdmin.js";

export async function POST(req: Request) {
  const { uid, email, name, token } = await req.json();
  const db = admin.firestore();

  await db.collection("signupRequests").doc(token).set({
    uid,
    email,
    name,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    expiresAt: admin.firestore.Timestamp.fromDate(new Date(Date.now() + 15 * 60 * 1000)), // 15 min
  });

  return NextResponse.json({ success: true });
}
