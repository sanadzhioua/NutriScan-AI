import path from 'path';
import dotenv from 'dotenv';

const result = dotenv.config({ path: path.resolve(__dirname, '../.env') });
if (result.error) {
    console.error('Error loading .env file:', result.error);
} else {
    console.log('.env file loaded successfully');
    console.log('Parsed env:', JSON.stringify(result.parsed, null, 2));
    console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Set' : 'Not Set');
}

import app from './app';

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
