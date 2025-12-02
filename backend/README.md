# CaloriVision Backend

This is the backend for the CaloriVision application, built with Node.js, Express, PostgreSQL, and Prisma. It includes features for user authentication, food tracking, statistics, and AI-powered food detection.

## Prerequisites

- Node.js (v18+)
- PostgreSQL (v12+)

## Installation

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    - The `.env` file is already created. Ensure `DATABASE_URL` points to your running PostgreSQL instance.
    - Default: `postgresql://postgres:postgres@localhost:5432/calorivision?schema=public`

4.  Initialize the database:
    ```bash
    npx prisma db push
    ```

5.  (Optional) Seed the database with sample data:
    ```bash
    npm run seed
    ```

## Running the Server

- **Development Mode:**
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:3001`.

- **Production Build:**
    ```bash
    npm run build
    npm start
    ```

## API Endpoints

### Authentication
- `POST /api/auth/signup`: Create a new account.
- `POST /api/auth/login`: Login and receive a JWT.

### User
- `GET /api/user/profile`: Get current user profile.
- `PUT /api/user/profile`: Update profile (goals).

### Food
- `GET /api/food`: List all available foods.
- `POST /api/food`: Create a new food item.
- `DELETE /api/food/:id`: Delete a food item.

### History
- `GET /api/history`: Get food history.
- `POST /api/history`: Log a meal.
- `DELETE /api/history/:id`: Remove a log entry.

### Statistics
- `GET /api/stats/daily`: Daily macronutrient totals.
- `GET /api/stats/weekly`: Weekly totals.
- `GET /api/stats/monthly`: Monthly totals.

### AI Vision
- `POST /api/vision/detect-food`: Upload an image to detect food and get nutritional estimates.
    - **Body:** `form-data` with key `image` (file).

## Testing

Run unit tests:
```bash
npm test
```
