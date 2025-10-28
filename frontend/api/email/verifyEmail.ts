/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from "../../src/firebase";

import { doc, getDoc, updateDoc } from "firebase/firestore";

export async function POST(req: { json: () => PromiseLike<{ email: any; token: any; }> | { email: any; token: any; }; }) {
    try {
        const { email, token } = await req.json();
        if (!email || !token) {
            return Response.json({ success: false, error: "Missing email or token" });
        }

        const userRef = doc(db, "users", email);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) {
            return Response.json({ success: false, error: "User not found" });
        }

        const data = userDoc.data();
        if (data.verifyToken !== token) {
            return Response.json({ success: false, error: "Invalid token" });
        }

        await updateDoc(userRef, {
            verified: true,
            verifyToken: null,
        });

        return Response.json({ success: true, message: "Email verified successfully" });
    } catch (error) {
        console.error("Verification error:", error);
        return Response.json({ success: false, error: "Server error" });
    }
}
