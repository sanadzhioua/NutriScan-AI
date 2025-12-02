"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMonthlyStats = exports.getWeeklyStats = exports.getDailyStats = void 0;
const client_1 = require("@prisma/client");
const date_fns_1 = require("date-fns");
const prisma = new client_1.PrismaClient();
const getStatsForRange = (userId, startDate, endDate) => __awaiter(void 0, void 0, void 0, function* () {
    const history = yield prisma.foodHistory.findMany({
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
});
const getDailyStats = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const now = new Date();
        const stats = yield getStatsForRange(req.user.userId, (0, date_fns_1.startOfDay)(now), (0, date_fns_1.endOfDay)(now));
        res.json(stats);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.getDailyStats = getDailyStats;
const getWeeklyStats = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const now = new Date();
        const stats = yield getStatsForRange(req.user.userId, (0, date_fns_1.startOfWeek)(now), (0, date_fns_1.endOfWeek)(now));
        res.json(stats);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.getWeeklyStats = getWeeklyStats;
const getMonthlyStats = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const now = new Date();
        const stats = yield getStatsForRange(req.user.userId, (0, date_fns_1.startOfMonth)(now), (0, date_fns_1.endOfMonth)(now));
        res.json(stats);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.getMonthlyStats = getMonthlyStats;
