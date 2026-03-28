import express from 'express';
// --- FIXED IMPORT PATH: Points to the 'services' folder now ---
import { generatePlan } from '../services/gemini'; 

const router = express.Router();

router.post('/generate-plan', generatePlan);

export default router;