import admin from "firebase-admin";
import fs from "fs";
import path from "path";

/**
 * Function to read Firebase service account credentials safely.
 */
function getServiceAccount() {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

  if (!serviceAccountPath) {
    throw new Error("❌ FIREBASE_SERVICE_ACCOUNT_PATH not set in .env");
  }

  // Resolve relative path (e.g., "./serviceAccountKey.json")
  const resolvedPath = path.resolve(serviceAccountPath);

  // Check if file exists
  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`❌ Service account file not found at: ${resolvedPath}`);
  }

  // Parse JSON key file
  const raw = fs.readFileSync(resolvedPath, "utf8");
  const json = JSON.parse(raw);

  return json;
}

// ✅ Initialize Firebase Admin once
if (!admin.apps.length) {
  const serviceAccount = getServiceAccount();

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  });

  console.log("✅ Firebase Admin initialized successfully");
}

export default admin;
