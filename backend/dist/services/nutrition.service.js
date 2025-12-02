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
exports.getNutritionForLabel = void 0;
const food_database_1 = require("../data/food-database");
const getNutritionForLabel = (label) => __awaiter(void 0, void 0, void 0, function* () {
    const lowerLabel = label.toLowerCase();
    // 1. Exact match
    if (food_database_1.nutritionDatabase[lowerLabel]) {
        return Object.assign({ name: label }, food_database_1.nutritionDatabase[lowerLabel]);
    }
    // 2. Partial match (key contained in label)
    // e.g. "pepperoni pizza" -> matches "pizza"
    const partialMatch = Object.keys(food_database_1.nutritionDatabase).find(key => lowerLabel.includes(key));
    if (partialMatch) {
        return Object.assign({ name: label }, food_database_1.nutritionDatabase[partialMatch]);
    }
    // 3. Reverse partial match (label contained in key)
    // e.g. "fries" -> matches "french fries"
    const reverseMatch = Object.keys(food_database_1.nutritionDatabase).find(key => key.includes(lowerLabel));
    if (reverseMatch) {
        return Object.assign({ name: label }, food_database_1.nutritionDatabase[reverseMatch]);
    }
    // 4. Default fallback with estimation flag
    // Generate somewhat realistic random numbers based on a "generic meal" profile
    // to avoid everything looking exactly the same, but flag it as an estimate.
    return {
        name: label,
        calories: Math.floor(Math.random() * (400 - 100 + 1)) + 100,
        protein: Math.floor(Math.random() * (20 - 5 + 1)) + 5,
        carbs: Math.floor(Math.random() * (40 - 10 + 1)) + 10,
        fat: Math.floor(Math.random() * (15 - 5 + 1)) + 5,
        servingSize: '100g (Estimated)',
        isEstimate: true
    };
});
exports.getNutritionForLabel = getNutritionForLabel;
