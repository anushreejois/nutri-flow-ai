import mongoose, { Document } from 'mongoose';

// 1. Tell TypeScript exactly what fields exist on a User
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  resetStartDate: Date | null;
  resetDaysCompleted: number[];
  lastPeriodDate: Date | null;
  cycleLength: number;
  
  // The '?' means these are optional (older users might not have them yet)
  age?: number;
  weight?: number;
  height?: number;
  gender?: string;  // <--- ADDED THIS
  dietary?: string; // <--- ADDED THIS
  dietaryPreference?: string; 
  goal?: string;
  activityLevel?: string;
}

// 2. The Mongoose Schema (Tells the database how to store it)
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  
  // --- TRACKING DATA ---
  resetStartDate: { type: Date, default: null },
  resetDaysCompleted: { type: [Number], default: [] },
  lastPeriodDate: { type: Date, default: null },
  cycleLength: { type: Number, default: 28 },

  // --- PHYSICAL PROFILE DATA ---
  age: { type: Number },
  weight: { type: Number },
  height: { type: Number },
  gender: { type: String, default: 'female' }, // <--- ADDED THIS
  dietary: { type: String, default: 'standard' }, // <--- ADDED THIS
  dietaryPreference: { type: String, default: 'none' },
  goal: { type: String, default: 'maintain' },
  activityLevel: { type: String, default: 'moderate' }
  
}, { timestamps: true });

// 3. Connect the Interface to the Model
export default mongoose.model<IUser>('User', userSchema);