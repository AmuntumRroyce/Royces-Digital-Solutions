/**
 * Firebase Admin SDK initialisation.
 * If no service-account credentials are set, the backend runs in DEV MODE with an
 * in-memory store (data is lost on restart). It never silently pretends to save to Firestore.
 */
import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

const hasCreds = Boolean(
  process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY
);

let db = null;
if (hasCreds) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    }),
  });
  db = admin.firestore();
  console.log('✅ Firebase Admin connected: data is saved to Firestore.');
} else {
  console.warn('⚠️  DEV MODE: Firebase credentials not set. Using an in-memory store (data resets on restart).');
}

export const firebaseEnabled = hasCreds;
export { admin, db };
