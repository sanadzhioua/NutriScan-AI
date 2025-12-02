import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';

const PYTHON_SERVICE_URL = 'http://localhost:5000/detect';

export const detectFoodInImage = async (imagePath: string) => {
    try {
        const formData = new FormData();
        formData.append('image', fs.createReadStream(imagePath));

        const response = await axios.post(PYTHON_SERVICE_URL, formData, {
            headers: {
                ...formData.getHeaders()
            }
        });

        // Map Python service results to our format
        // The Python service returns { foods: [{ name, confidence, boundingBox, isFood }] }
        return response.data.foods.map((item: any) => ({
            className: item.name,
            probability: item.confidence,
            boundingBox: item.boundingBox,
            source: 'yolov8'
        }));

    } catch (error) {
        console.error('Error connecting to Python vision service:', error);
        // Fallback or re-throw
        throw new Error('Failed to detect food via AI service');
    }
};
