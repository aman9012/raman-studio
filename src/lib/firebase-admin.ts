import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function getPrivateKey(): string {
  let key = process.env.FIREBASE_PRIVATE_KEY;
  if (!key) {
    throw new Error("FIREBASE_PRIVATE_KEY is not set in the environment.");
  }

  // In case a hosting provider or shell strips/adds surrounding quotes
  if (key.startsWith('"') && key.endsWith('"')) {
    key = key.slice(1, -1);
  }

  // Convert literal \n sequences (from single-line env storage) into real newlines
  key = key.replace(/\\n/g, "\n");

  return key;
}

function getFirebaseAdminApp(): App {
  const existingApps = getApps();
  if (existingApps.length > 0) return existingApps[0];

  const privateKey = getPrivateKey();

  try {
    return initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey,
      }),
    });
  } catch (err) {
    // Safe diagnostics only — never logs the key itself
    console.error("[firebase-admin] initializeApp failed:", {
      projectIdSet: !!process.env.FIREBASE_PROJECT_ID,
      clientEmailSet: !!process.env.FIREBASE_CLIENT_EMAIL,
      privateKeyLength: privateKey.length,
      startsWithHeader: privateKey.startsWith("-----BEGIN PRIVATE KEY-----"),
      endsWithFooter: privateKey.trim().endsWith("-----END PRIVATE KEY-----"),
      stillHasLiteralBackslashN: privateKey.includes("\\n"),
    });
    throw err;
  }
}

export const firestore = getFirestore(getFirebaseAdminApp());