/* eslint-disable @typescript-eslint/no-unused-vars */
// src/server/firebaseAdmin.ts
import admin from "firebase-admin";
import fs from "fs";

function getServiceAccount() {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        try {
            return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
        } catch (e) {
            throw new Error("Invalid FIREBASE_SERVICE_ACCOUNT_JSON (not valid JSON)");
        }
    }
    if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
        const p = process.cwd() + "/" + process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
        if (!fs.existsSync(p)) throw new Error("Service account file not found at " + p);
        const raw = fs.readFileSync(p, "utf8");
        try {
            return JSON.parse(raw);
        } catch (e) {
            throw new Error("Invalid JSON in FIREBASE_SERVICE_ACCOUNT_PATH file");
        }
    }
    throw new Error("No Firebase service account configured in env");
}

if (!admin.apps.length) {
    const serviceAccount = getServiceAccount();
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
    });
}

export default admin;
