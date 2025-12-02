"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const path_1 = __importDefault(require("path"));
// Routes
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const food_routes_1 = __importDefault(require("./routes/food.routes"));
const history_routes_1 = __importDefault(require("./routes/history.routes"));
const stats_routes_1 = __importDefault(require("./routes/stats.routes"));
const vision_routes_1 = __importDefault(require("./routes/vision.routes"));
const nutrition_routes_1 = __importDefault(require("./routes/nutrition.routes"));
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use((0, morgan_1.default)('dev'));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Serve static files (uploads)
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '../uploads')));
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', user_routes_1.default);
app.use('/api/foods', food_routes_1.default);
app.use('/api/history', history_routes_1.default);
app.use('/api/stats', stats_routes_1.default);
app.use('/api/vision', vision_routes_1.default);
app.use('/api/nutrition', nutrition_routes_1.default);
// Health check
app.get('/', (req, res) => {
    res.json({ message: 'CaloriVision Backend is running' });
});
exports.default = app;
