import express from 'express';
import { getFoods, createFood, deleteFood } from '../controllers/food.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', authenticate, getFoods);
router.post('/', authenticate, createFood);
router.delete('/:id', authenticate, deleteFood);

export default router;
