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
exports.deleteFood = exports.createFood = exports.getFoods = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const prisma = new client_1.PrismaClient();
const foodSchema = zod_1.z.object({
    name: zod_1.z.string(),
    calories: zod_1.z.number().int().nonnegative(),
    protein: zod_1.z.number().nonnegative(),
    carbs: zod_1.z.number().nonnegative(),
    fat: zod_1.z.number().nonnegative(),
    servingSize: zod_1.z.string(),
});
const getFoods = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const foods = yield prisma.food.findMany();
        res.json(foods);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.getFoods = getFoods;
const createFood = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = foodSchema.parse(req.body);
        const food = yield prisma.food.create({ data });
        res.status(201).json(food);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.createFood = createFood;
const deleteFood = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield prisma.food.delete({ where: { id } });
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.deleteFood = deleteFood;
