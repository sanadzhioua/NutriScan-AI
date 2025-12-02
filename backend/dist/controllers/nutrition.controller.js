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
exports.analyzeMeal = void 0;
const food_database_1 = require("../data/food-database");
const analyzeMeal = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { ingredients } = req.body;
        if (!ingredients || !Array.isArray(ingredients)) {
            return res.status(400).json({ error: 'Invalid ingredients format' });
        }
        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        let totalFat = 0;
        const analysisResults = [];
        const tips = [];
        // 1. Calculate Totals
        for (const item of ingredients) {
            const foodData = findFood(item.name);
            // Default to 0 if not found, or maybe estimate?
            // For now, we use the database or a default fallback
            const baseCalories = foodData ? foodData.calories : 0;
            const baseProtein = foodData ? foodData.protein : 0;
            const baseCarbs = foodData ? foodData.carbs : 0;
            const baseFat = foodData ? foodData.fat : 0;
            // Database is usually per 100g or per serving. 
            // Let's assume database values are roughly per 100g for calculation simplicity 
            // OR we need to parse the "servingSize" string which is hard.
            // For this feature, let's standardize: The user inputs grams, and we assume our DB values are for ~100g 
            // (This is an approximation, a real app would normalize the DB).
            // Looking at food-database.ts, 'apple' is 52 cal (182g). So 52/182 cal per gram.
            // To make this accurate without parsing strings, let's use a simplified heuristic:
            // We will assume the values in DB are for the "servingSize" specified.
            // We will try to parse the gram weight from servingSize (e.g. "1 medium (182g)" -> 182).
            const servingWeight = parseServingSize((foodData === null || foodData === void 0 ? void 0 : foodData.servingSize) || '100g');
            const ratio = item.quantity / servingWeight;
            const calories = Math.round(baseCalories * ratio);
            const protein = Number((baseProtein * ratio).toFixed(1));
            const carbs = Number((baseCarbs * ratio).toFixed(1));
            const fat = Number((baseFat * ratio).toFixed(1));
            totalCalories += calories;
            totalProtein += protein;
            totalCarbs += carbs;
            totalFat += fat;
            analysisResults.push(Object.assign(Object.assign({}, item), { found: !!foodData, calories,
                protein,
                carbs,
                fat }));
        }
        // 2. Generate Tips
        if (totalCalories > 800) {
            tips.push("This meal is quite high in calories. Consider reducing portion sizes or increasing vegetable content to add volume without calories.");
        }
        const proteinRatio = (totalProtein * 4) / totalCalories;
        if (proteinRatio < 0.15) {
            tips.push("This meal is low in protein. Adding a source of protein (chicken, beans, tofu) can help with satiety and muscle maintenance.");
        }
        const fatRatio = (totalFat * 9) / totalCalories;
        if (fatRatio > 0.40) {
            tips.push("This meal is high in fat. Try swapping fried components for grilled or steamed options, or reduce added oils.");
        }
        if (totalCarbs > 100 && proteinRatio < 0.1) {
            tips.push("High carbohydrate load detected. Pairing these carbs with fiber or protein can help stabilize blood sugar levels.");
        }
        if (ingredients.some(i => ['sugar', 'candy', 'soda', 'syrup'].some(s => i.name.toLowerCase().includes(s)))) {
            tips.push("Contains added sugars. Try using natural sweeteners like fruit or reducing the quantity.");
        }
        if (ingredients.some(i => ['salt', 'soy sauce'].some(s => i.name.toLowerCase().includes(s)))) {
            tips.push("Watch out for sodium levels. Using herbs and spices instead of salt can add flavor without the blood pressure impact.");
        }
        if (tips.length === 0) {
            tips.push("Great job! This looks like a balanced meal.");
        }
        res.json({
            totals: {
                calories: Math.round(totalCalories),
                protein: Math.round(totalProtein),
                carbs: Math.round(totalCarbs),
                fat: Math.round(totalFat)
            },
            ingredients: analysisResults,
            tips
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to analyze meal' });
    }
});
exports.analyzeMeal = analyzeMeal;
// Helper to find food (fuzzy match)
function findFood(query) {
    const lower = query.toLowerCase();
    // Exact
    if (food_database_1.nutritionDatabase[lower])
        return food_database_1.nutritionDatabase[lower];
    // Partial
    const key = Object.keys(food_database_1.nutritionDatabase).find(k => k.includes(lower) || lower.includes(k));
    if (key)
        return food_database_1.nutritionDatabase[key];
    return null;
}
// Helper to parse "1 medium (182g)" -> 182
function parseServingSize(sizeStr) {
    const match = sizeStr.match(/(\d+)g/);
    if (match)
        return parseInt(match[1]);
    return 100; // Default to 100g if no gram weight found
}
