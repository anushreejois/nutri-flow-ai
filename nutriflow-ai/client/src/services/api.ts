/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// --- AUTHENTICATION API ---

export const registerUser = async (userData: any) => {
  const response = await axios.post(`${API_URL}/auth/register`, userData);
  // Save user info to LocalStorage so they stay logged in
  if (response.data) {
    localStorage.setItem('userInfo', JSON.stringify(response.data));
  }
  return response.data;
};

export const loginUser = async (userData: any) => {
  const response = await axios.post(`${API_URL}/auth/login`, userData);
  if (response.data) {
    localStorage.setItem('userInfo', JSON.stringify(response.data));
  }
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem('userInfo');
};

// --- AI PLAN API ---

export const generatePlan = async (userData: any) => {
  try {
    // Check if user is logged in to attach their ID
    const userInfo = localStorage.getItem('userInfo');
    const userId = userInfo ? JSON.parse(userInfo)._id : null;

    const payload = { ...userData, userId }; // Add userId to the data sent to backend

    const response = await axios.post(`${API_URL}/ai/generate-plan`, payload);
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
// ... existing imports and functions

// --- USER PROGRESS API ---

export const getUserProfile = async (userId: string) => {
  const response = await axios.get(`${API_URL}/user/profile/${userId}`);
  return response.data;
};

export const updateResetProgress = async (userId: string, dayNumber: number) => {
  const response = await axios.put(`${API_URL}/user/reset-progress`, { userId, dayNumber });
  return response.data;
};
export const updateCycleData = async (userId: string, date: Date | null, length?: number) => {
  const response = await axios.put(`${API_URL}/user/cycle-data`, { userId, date, length });
  return response.data;
};