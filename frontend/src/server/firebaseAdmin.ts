// /* eslint-disable @typescript-eslint/no-unused-vars */
// // src/server/firebaseAdmin.ts
// import admin from "firebase-admin";
// import fs from "fs";

// function getServiceAccount() {
//     if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
//         try {
//             return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
//         } catch (e) {
//             throw new Error("Invalid FIREBASE_SERVICE_ACCOUNT_JSON (not valid JSON)");
//         }
//     }
//     if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
//         const p = process.cwd() + "/" + process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
//         if (!fs.existsSync(p)) throw new Error("Service account file not found at " + p);
//         const raw = fs.readFileSync(p, "utf8");
//         try {
//             return JSON.parse(raw);
//         } catch (e) {
//             throw new Error("Invalid JSON in FIREBASE_SERVICE_ACCOUNT_PATH file");
//         }
//     }
//     throw new Error("No Firebase service account configured in env");
// }

// if (!admin.apps.length) {
//     const serviceAccount = getServiceAccount();
//     admin.initializeApp({
//         credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
//     });
// }

// export default admin;


/* eslint-disable @typescript-eslint/no-unused-vars */
import admin from "firebase-admin";
import fs from "fs";

/**
 * Loads Firebase Admin service account credentials safely
 * from one of three possible sources:
 *  1️⃣ FIREBASE_SERVICE_ACCOUNT_JSON  (JSON string)
 *  2️⃣ FIREBASE_SERVICE_ACCOUNT_KEY   (JSON string – alternate name)
 *  3️⃣ FIREBASE_SERVICE_ACCOUNT_PATH  (file path)
 */
function getServiceAccount() {
    // Option 1 or 2: Environment variable as JSON string
    const key =
        process.env.FIREBASE_SERVICE_ACCOUNT_JSON ||
        process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

    if (key) {
        try {
            return JSON.parse(key);
        } catch (e) {
            throw new Error("Invalid Firebase service account JSON in environment variable");
        }
    }

    // Option 3: File path
    if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
        const p = process.cwd() + "/" + process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
        if (!fs.existsSync(p)) {
            throw new Error("Service account file not found at " + p);
        }
        const raw = fs.readFileSync(p, "utf8");
        try {
            return JSON.parse(raw);
        } catch (e) {
            throw new Error("Invalid JSON in FIREBASE_SERVICE_ACCOUNT_PATH file");
        }
    }

    // Nothing found
    throw new Error("No Firebase service account configured in environment variables");
}

// Initialize Firebase Admin only once
if (!admin.apps.length) {
    const serviceAccount = getServiceAccount();

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
    });
}

export default admin;
