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
exports.deleteHistory = exports.addHistory = exports.getHistory = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const prisma = new client_1.PrismaClient();
const historySchema = zod_1.z.object({
    foodId: zod_1.z.string(),
    date: zod_1.z.string().datetime().optional(),
    quantity: zod_1.z.number().positive(),
    mealType: zod_1.z.enum(['BREAKFAST', 'LUNCH', 'DINNER', 'SNACK']).optional(),
});
const getHistory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const history = yield prisma.foodHistory.findMany({
            where: { userId: req.user.userId },
            include: { food: true },
            orderBy: { date: 'desc' },
        });
        res.json(history);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.getHistory = getHistory;
const addHistory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = historySchema.parse(req.body);
        const history = yield prisma.foodHistory.create({
            data: Object.assign(Object.assign({}, data), { userId: req.user.userId }),
            include: { food: true },
        });
        res.status(201).json(history);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.addHistory = addHistory;
const deleteHistory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        // Ensure user owns the record
        const record = yield prisma.foodHistory.findUnique({ where: { id } });
        if (!record || record.userId !== req.user.userId) {
            return res.status(404).json({ error: 'Record not found' });
        }
        yield prisma.foodHistory.delete({ where: { id } });
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.deleteHistory = deleteHistory;
