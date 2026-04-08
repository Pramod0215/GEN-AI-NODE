import dotenv from 'dotenv';

dotenv.config();

export const OPENAI_KEY = process.env.OPENAI_API_KEY?.trim();
export const GEMINI_KEY = process.env.GEMINI_API_KEY?.trim();