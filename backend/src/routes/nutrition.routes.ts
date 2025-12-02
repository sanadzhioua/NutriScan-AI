import express from 'express';
import { analyzeMeal } from '../controllers/nutrition.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

router.post('/analyze', authenticate, analyzeMeal);

export default router;
