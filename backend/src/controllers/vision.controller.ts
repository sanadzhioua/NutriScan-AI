import { Request, Response } from 'express';
import { detectFoodInImage } from '../services/vision.service';
import { getNutritionForLabel } from '../services/nutrition.service';
import fs from 'fs';

export const detectFood = async (req: Request, res: Response) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image uploaded' });
    }

    try {
        const predictions = await detectFoodInImage(req.file.path);

        // Take top 20 predictions to catch everything from both models
        const topPredictions = predictions.slice(0, 20);

        const detectedFoods = await Promise.all(topPredictions.map(async (p: any) => {
            const nutrition = await getNutritionForLabel(p.className);
            return {
                ...nutrition,
                confidence: p.probability
            };
        }));

        res.json({
            detected_foods: detectedFoods,
            message: "Select the correct food from the list"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to process image' });
    } finally {
        // Cleanup file asynchronously to avoid EBUSY errors on Windows
        if (req.file) {
            fs.unlink(req.file.path, (err) => {
                if (err) console.error('Error deleting file:', err);
            });
        }
    }
};
