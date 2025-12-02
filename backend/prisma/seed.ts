import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    // Create a test user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = await prisma.user.upsert({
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
        await prisma.food.create({
            data: food,
        });
    }

    console.log('Seeded foods');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
