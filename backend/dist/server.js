"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const result = dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../.env') });
if (result.error) {
    console.error('Error loading .env file:', result.error);
}
else {
    console.log('.env file loaded successfully');
    console.log('Parsed env:', JSON.stringify(result.parsed, null, 2));
    console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Set' : 'Not Set');
}
const app_1 = __importDefault(require("./app"));
const PORT = process.env.PORT || 3001;
app_1.default.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
