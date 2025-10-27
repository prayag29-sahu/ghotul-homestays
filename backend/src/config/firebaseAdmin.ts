import admin from "firebase-admin";
import fs from "fs";
import path from "path";

function getServiceAccount() {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

  if (!serviceAccountPath) {
    throw new Error("❌ FIREBASE_SERVICE_ACCOUNT_PATH not set in .env");
  }

  const resolvedPath = path.resolve(serviceAccountPath);

  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`❌ Service account file not found at: ${resolvedPath}`);
  }

  const raw = fs.readFileSync(resolvedPath, "utf8");
  const json = JSON.parse(raw);

  return json;
}

// Initialize Firebase Admin only once
if (!admin.apps.length) {
  const serviceAccount = getServiceAccount();

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  });

  console.log("✅ Firebase Admin initialized successfully");
}

export default admin;
