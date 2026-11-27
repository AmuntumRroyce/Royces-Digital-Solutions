import express from 'express';
import { createLead, getAllLeads } from '../controllers/leadController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/', createLead);
router.get('/', requireAdmin, getAllLeads);
export default router;
