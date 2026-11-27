/**
 * Protects admin routes. Expects `Authorization: Bearer <Firebase ID token>` from a user
 * whose token carries the custom claim `admin: true`
 * (grant it with:  npm run set-admin -- you@gmail.com).
 *
 * DEV MODE only (no Firebase credentials AND NODE_ENV !== 'production'): requests are allowed
 * so you can test locally. In production this bypass can never activate.
 */
import { admin, firebaseEnabled } from '../config/firebaseAdmin.js';

export async function requireAdmin(req, res, next) {
  if (!firebaseEnabled) {
    if (process.env.NODE_ENV === 'production') {
      return res.status(503).json({ error: 'Server is not configured for authentication.' });
    }
    req.admin = { uid: 'dev', email: 'dev@localhost' };
    return next();
  }
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Sign in required.' });
  try {
    const decoded = await admin.auth().verifyIdToken(token, true);
    if (decoded.admin !== true) return res.status(403).json({ error: 'This account is not an admin.' });
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Session expired. Please sign in again.' });
  }
}
