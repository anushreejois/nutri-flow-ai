import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  
  // --- TRACKING DATA ---
  resetStartDate: { type: Date, default: null },
  resetDaysCompleted: { type: [Number], default: [] },
  
  // Cycle Data
  lastPeriodDate: { type: Date, default: null },
  cycleLength: { type: Number, default: 28 } // <--- NEW FIELD
  
}, { timestamps: true });

export default mongoose.model('User', userSchema);