import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

const prisma = new PrismaClient();

const getStatsForRange = async (userId: string, startDate: Date, endDate: Date) => {
    const history = await prisma.foodHistory.findMany({
        where: {
            userId,
            date: {
                gte: startDate,
                lte: endDate,
            },
        },
        include: { food: true },
    });

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    history.forEach((item) => {
        totalCalories += item.food.calories * item.quantity;
        totalProtein += item.food.protein * item.quantity;
        totalCarbs += item.food.carbs * item.quantity;
        totalFat += item.food.fat * item.quantity;
    });

    return {
        totalCalories,
        totalProtein,
        totalCarbs,
        totalFat,
    };
};

export const getDailyStats = async (req: Request | any, res: Response) => {
    try {
        const now = new Date();
        const stats = await getStatsForRange(req.user.userId, startOfDay(now), endOfDay(now));
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getWeeklyStats = async (req: Request | any, res: Response) => {
    try {
        const now = new Date();
        const stats = await getStatsForRange(req.user.userId, startOfWeek(now), endOfWeek(now));
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getMonthlyStats = async (req: Request | any, res: Response) => {
    try {
        const now = new Date();
        const stats = await getStatsForRange(req.user.userId, startOfMonth(now), endOfMonth(now));
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
