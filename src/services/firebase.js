/**
 * Firebase Web SDK. Used ONLY for admin sign-in (Firebase Auth).
 * All data goes through the backend API, so no dummy keys and no direct database writes from the browser.
 */
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

export const firebaseConfigured = Boolean(import.meta.env.VITE_FIREBASE_API_KEY);

let app = null;
if (firebaseConfigured) {
  app = getApps()[0] ?? initializeApp({
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  });
}

export const auth = app ? getAuth(app) : null;
export default app;
