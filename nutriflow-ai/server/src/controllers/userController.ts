import { Request, Response } from 'express';
import User from '../models/User';

// @desc    Update 21-Day Reset Progress
// @route   PUT /api/user/reset-progress
export const updateResetProgress = async (req: Request, res: Response) => {
  try {
    const { userId, dayNumber } = req.body; // Expect userId and the day they finished

    const user = await User.findById(userId);

    if (user) {
      // If day is not already in the list, add it
      if (!user.resetDaysCompleted.includes(dayNumber)) {
        user.resetDaysCompleted.push(dayNumber);
        
        // If this is their first day, set the start date
        if (user.resetStartDate === null) {
          user.resetStartDate = new Date();
        }
        
        await user.save();
      }

      res.json({ 
        resetDaysCompleted: user.resetDaysCompleted,
        resetStartDate: user.resetStartDate 
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get User Profile (to load progress on login)
// @route   GET /api/user/profile/:id
export const getUserProfile = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id).select('-password'); // Don't send password
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
// ... existing imports

// @desc    Update Cycle Data
// @route   PUT /api/user/cycle-data
export const updateCycleData = async (req: Request, res: Response) => {
  try {
    const { userId, date, length } = req.body; 

    const user = await User.findById(userId);

    if (user) {
      if (date) user.lastPeriodDate = date;
      if (length) user.cycleLength = length;
      
      await user.save();

      res.json({ 
        lastPeriodDate: user.lastPeriodDate, 
        cycleLength: user.cycleLength 
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};