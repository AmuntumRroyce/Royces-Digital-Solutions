/**
 * ROYCE DIGITAL SOLUTIONS - BACKEND API (Express + Firebase Admin)
 * Run:  npm run server   (or  npm run dev:all  for frontend + backend together)
 */
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

dotenv.config();

import './config/firebaseAdmin.js';
import { emailEnabled } from './services/mailer.js';
import leadRoutes from './routes/leadRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { firebaseEnabled } from './config/firebaseAdmin.js';

const app = express();
const PORT = process.env.PORT || 5000;
const isProd = process.env.NODE_ENV === 'production';
const onVercel = Boolean(process.env.VERCEL);
const origins = (process.env.CLIENT_URL || 'http://localhost:3000').split(',').map((s) => s.trim());

if (isProd) app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: [...origins, 'http://localhost:5173', 'http://127.0.0.1:3000'], credentials: true }));
app.use(express.json({ limit: '50kb' }));

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Anti-spam: public forms are limited per IP
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 12, standardHeaders: true, legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Please try again in a few minutes.' },
  skip: (req) => req.method === 'GET',
});

// Safety: in production the API refuses to run without a real database (the in-memory store would lose bookings)
app.use('/api', (req, res, next) => {
  if (isProd && !firebaseEnabled && req.path !== '/health') {
    return res.status(503).json({ error: 'Server is not configured yet (missing Firebase credentials).' });
  }
  next();
});

app.get('/api/health', (req, res) =>
  res.json({ status: 'online', service: 'Royce Digital Solutions API', database: firebaseEnabled ? 'firestore' : 'memory (dev mode)', email: emailEnabled ? 'gmail' : 'console (dev mode)', timestamp: new Date().toISOString() })
);

app.use('/api/leads', formLimiter, leadRoutes);
app.use('/api/bookings', formLimiter, bookingRoutes);
app.use('/api/reviews', formLimiter, reviewRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Endpoint not found' }));

// Production: serve the built frontend (npm run build) from the same server
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (isProd && !onVercel && fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: 'Internal Server Error', message: isProd ? 'An unexpected error occurred.' : err.message });
});

// On Vercel the platform calls the exported app; locally / on a normal server we listen on a port.
if (!onVercel) {
  app.listen(PORT, () => {
    console.log('=======================================================');
    console.log('🚀 Royce Digital Solutions API running');
    console.log(`📍 http://localhost:${PORT}   (database: ${firebaseEnabled ? 'Firestore' : 'in-memory DEV'}, email: ${emailEnabled ? 'Gmail' : 'console DEV'})`);
    console.log('=======================================================');
  });
}

export default app;
