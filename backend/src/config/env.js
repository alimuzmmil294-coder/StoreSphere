import dotenv from 'dotenv';

dotenv.config();

export const nodeEnv = process.env.NODE_ENV || 'development';
export const port = Number(process.env.PORT) || 5000;
export const mongoUri = process.env.MONGO_URI;
export const jwtSecret = process.env.JWT_SECRET || 'development_secret_change_me';
export const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
