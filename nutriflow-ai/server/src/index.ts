import dotenv from 'dotenv';
// 1. MUST BE FIRST: Load variables before ANY other imports
dotenv.config(); 

import express, { Request, Response } from 'express';
import cors from 'cors';
import connectToDatabase from './config/db'; 
import aiRoutes from './routes/aiRoutes';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import habitRoutes from './routes/habitRoutes';
import blogRoutes from './routes/blogRoutes';

// --- LOGGING SECTION ---
console.log("-----------------------------------------");
// Check for Groq since that's our new "Hassle-Free" engine
if (process.env.GROQ_API_KEY) {
  console.log("🚀 AI ENGINE (GROQ): ✅ READY");
} else {
  console.log("🚀 AI ENGINE (GROQ): ❌ NOT FOUND (Check .env)");
}

if (process.env.MONGO_URI) {
  console.log("📁 DATABASE CONFIG: ✅ FOUND");
}
console.log("-----------------------------------------");

// Connect to MongoDB
connectToDatabase(); 

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/blogs', blogRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('NutriFlow AI API is running...');
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});