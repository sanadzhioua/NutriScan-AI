import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const foodSchema = z.object({
    name: z.string(),
    calories: z.number().int().nonnegative(),
    protein: z.number().nonnegative(),
    carbs: z.number().nonnegative(),
    fat: z.number().nonnegative(),
    servingSize: z.string(),
});

export const getFoods = async (req: Request, res: Response) => {
    try {
        const foods = await prisma.food.findMany();
        res.json(foods);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createFood = async (req: Request, res: Response) => {
    try {
        const data = foodSchema.parse(req.body);
        const food = await prisma.food.create({ data });
        res.status(201).json(food);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteFood = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.food.delete({ where: { id } });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
