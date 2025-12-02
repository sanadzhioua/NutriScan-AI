import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

const updateProfileSchema = z.object({
    name: z.string().optional(),
    calorieGoal: z.number().int().positive().optional(),
    proteinGoal: z.number().int().positive().optional(),
    carbsGoal: z.number().int().positive().optional(),
    fatGoal: z.number().int().positive().optional(),
});

export const getProfile = async (req: Request | any, res: Response) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.userId },
            select: {
                id: true,
                email: true,
                name: true,
                calorieGoal: true,
                proteinGoal: true,
                carbsGoal: true,
                fatGoal: true,
            },
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateProfile = async (req: Request | any, res: Response) => {
    try {
        const data = updateProfileSchema.parse(req.body);

        const user = await prisma.user.update({
            where: { id: req.user.userId },
            data,
            select: {
                id: true,
                email: true,
                name: true,
                calorieGoal: true,
                proteinGoal: true,
                carbsGoal: true,
                fatGoal: true,
            },
        });

        res.json(user);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};
