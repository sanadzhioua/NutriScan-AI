import express from 'express';
import { getDailyStats, getWeeklyStats, getMonthlyStats } from '../controllers/stats.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/daily', authenticate, getDailyStats);
router.get('/weekly', authenticate, getWeeklyStats);
router.get('/monthly', authenticate, getMonthlyStats);

export default router;
