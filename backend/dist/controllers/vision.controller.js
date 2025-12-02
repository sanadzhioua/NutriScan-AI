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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectFood = void 0;
const vision_service_1 = require("../services/vision.service");
const nutrition_service_1 = require("../services/nutrition.service");
const fs_1 = __importDefault(require("fs"));
const detectFood = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    if (!req.file) {
        return res.status(400).json({ error: 'No image uploaded' });
    }
    try {
        const predictions = yield (0, vision_service_1.detectFoodInImage)(req.file.path);
        // Take top 20 predictions to catch everything from both models
        const topPredictions = predictions.slice(0, 20);
        const detectedFoods = yield Promise.all(topPredictions.map((p) => __awaiter(void 0, void 0, void 0, function* () {
            const nutrition = yield (0, nutrition_service_1.getNutritionForLabel)(p.className);
            return Object.assign(Object.assign({}, nutrition), { confidence: p.probability });
        })));
        res.json({
            detected_foods: detectedFoods,
            message: "Select the correct food from the list"
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to process image' });
    }
    finally {
        // Cleanup file asynchronously to avoid EBUSY errors on Windows
        if (req.file) {
            fs_1.default.unlink(req.file.path, (err) => {
                if (err)
                    console.error('Error deleting file:', err);
            });
        }
    }
});
exports.detectFood = detectFood;
