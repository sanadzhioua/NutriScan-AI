import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';

// Routes
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import foodRoutes from './routes/food.routes';
import historyRoutes from './routes/history.routes';
import statsRoutes from './routes/stats.routes';
import visionRoutes from './routes/vision.routes';
import nutritionRoutes from './routes/nutrition.routes';

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (uploads)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/vision', visionRoutes);
app.use('/api/nutrition', nutritionRoutes);

// Health check
app.get('/', (req, res) => {
    res.json({ message: 'CaloriVision Backend is running' });
});

export default app;
