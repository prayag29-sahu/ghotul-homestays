import { NextResponse } from "next/server";
import admin from "../../src/config/firebaseAdmin.js";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  const db = admin.firestore();

  if (!token) return NextResponse.json({ success: false, error: "Missing token" }, { status: 400 });

  const tokenDoc = await db.collection("signupRequests").doc(token).get();
  if (!tokenDoc.exists) {
    return NextResponse.json({ success: false, error: "Invalid or expired token" }, { status: 400 });
  }

  const data = tokenDoc.data();
  const uid = data?.uid;
  const email = data?.email;
  const name = data?.name;

  // ✅ Update verified in Firestore users collection
  await db.collection("users").doc(uid).update({ verified: true });

  // ✅ Enable Firebase user
  await admin.auth().updateUser(uid, { emailVerified: true });

  // ✅ Remove one-time token
  await db.collection("signupRequests").doc(token).delete();

  return NextResponse.redirect("https://ghotulstays.com/login?verified=true");
}
