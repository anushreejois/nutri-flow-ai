import express from 'express';
import { 
  updateResetProgress, 
  getUserProfile, 
  updateCycleData // <--- ADD THIS IMPORT
} from '../controllers/userController';

const router = express.Router();

router.put('/reset-progress', updateResetProgress);
router.put('/cycle-data', updateCycleData); // Now this will work
router.get('/profile/:id', getUserProfile);

export default router;