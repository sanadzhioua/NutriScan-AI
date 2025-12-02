import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const historySchema = z.object({
    foodId: z.string(),
    date: z.string().datetime().optional(),
    quantity: z.number().positive(),
    mealType: z.enum(['BREAKFAST', 'LUNCH', 'DINNER', 'SNACK']).optional(),
});

export const getHistory = async (req: Request | any, res: Response) => {
    try {
        const history = await prisma.foodHistory.findMany({
            where: { userId: req.user.userId },
            include: { food: true },
            orderBy: { date: 'desc' },
        });
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addHistory = async (req: Request | any, res: Response) => {
    try {
        const data = historySchema.parse(req.body);
        const history = await prisma.foodHistory.create({
            data: {
                ...data,
                userId: req.user.userId,
            },
            include: { food: true },
        });
        res.status(201).json(history);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteHistory = async (req: Request | any, res: Response) => {
    try {
        const { id } = req.params;
        // Ensure user owns the record
        const record = await prisma.foodHistory.findUnique({ where: { id } });
        if (!record || record.userId !== req.user.userId) {
            return res.status(404).json({ error: 'Record not found' });
        }

        await prisma.foodHistory.delete({ where: { id } });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
