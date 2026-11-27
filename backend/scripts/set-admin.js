// Usage:  npm run set-admin -- you@gmail.com
// Gives an existing Firebase user the admin role. They must sign out and in again afterwards.
import dotenv from 'dotenv';
dotenv.config();
import { admin, firebaseEnabled } from '../config/firebaseAdmin.js';

const email = process.argv[2];
if (!firebaseEnabled) { console.error('Set the FIREBASE_* variables in .env first.'); process.exit(1); }
if (!email) { console.error('Usage: npm run set-admin -- you@gmail.com'); process.exit(1); }
const user = await admin.auth().getUserByEmail(email);
await admin.auth().setCustomUserClaims(user.uid, { admin: true });
console.log(`✅ ${email} is now an admin. Sign out and sign in again.`);
process.exit(0);
