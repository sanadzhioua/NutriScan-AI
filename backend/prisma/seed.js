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
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        // Create a test user
        const hashedPassword = yield bcrypt.hash('password123', 10);
        const user = yield prisma.user.upsert({
            where: { email: 'test@example.com' },
            update: {},
            create: {
                email: 'test@example.com',
                name: 'Test User',
                password: hashedPassword,
                calorieGoal: 2200,
                proteinGoal: 160,
                carbsGoal: 240,
                fatGoal: 75,
            },
        });
        console.log({ user });
        // Create some foods
        const foods = [
            {
                name: 'Chicken Breast',
                calories: 165,
                protein: 31,
                carbs: 0,
                fat: 3.6,
                servingSize: '100g',
            },
            {
                name: 'Rice (White, Cooked)',
                calories: 130,
                protein: 2.7,
                carbs: 28,
                fat: 0.3,
                servingSize: '100g',
            },
            {
                name: 'Broccoli',
                calories: 55,
                protein: 3.7,
                carbs: 11.2,
                fat: 0.6,
                servingSize: '1 cup',
            },
            {
                name: 'Almonds',
                calories: 579,
                protein: 21,
                carbs: 22,
                fat: 50,
                servingSize: '100g',
            },
        ];
        for (const food of foods) {
            yield prisma.food.create({
                data: food,
            });
        }
        console.log('Seeded foods');
    });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
}));
