// server/src/routes/userRoutes.ts
import express from 'express';
import User from '../models/User';

const router = express.Router();

// GET User Profile
router.get('/profile/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Server error fetching profile" });
  }
});

// UPDATE User Profile
router.put('/profile', async (req, res) => {
  try {
    const { userId, name, age, weight, height, gender, goal, dietary } = req.body;

    const user = await User.findById(userId);

    if (user) {
      user.name = name || user.name;
      // Update health stats
      user.age = age || user.age;
      user.weight = weight || user.weight;
      user.height = height || user.height;
      user.gender = gender || user.gender;
      user.goal = goal || user.goal;
      user.dietary = dietary || user.dietary;

      const updatedUser = await user.save();

      // Return the updated user (excluding password)
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        age: updatedUser.age,
        weight: updatedUser.weight,
        height: updatedUser.height,
        gender: updatedUser.gender,
        goal: updatedUser.goal,
        dietary: updatedUser.dietary
      });
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Server error updating profile" });
  }
});

export default router;