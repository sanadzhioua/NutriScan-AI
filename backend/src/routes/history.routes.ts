import express from 'express';
import { getHistory, addHistory, deleteHistory } from '../controllers/history.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', authenticate, getHistory);
router.post('/', authenticate, addHistory);
router.delete('/:id', authenticate, deleteHistory);

export default router;
