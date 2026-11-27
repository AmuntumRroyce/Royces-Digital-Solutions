import express from 'express';
import { createReview, listPublicReviews } from '../controllers/reviewController.js';

const router = express.Router();
router.get('/', listPublicReviews);
router.post('/', createReview);
export default router;
