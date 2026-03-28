/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Droplet } from "lucide-react";
import { updateCycleData, getUserProfile } from "../services/api";

const CycleTracker = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null); // Full Date Object
  const [cycleLength, setCycleLength] = useState(28);
  const [loading, setLoading] = useState(true);

  const userInfo = localStorage.getItem("userInfo");
  const userId = userInfo ? JSON.parse(userInfo)._id : null;

  // 1. LOAD DATA ON MOUNT
  useEffect(() => {
    const loadData = async () => {
      if (userId) {
        try {
          const profile = await getUserProfile(userId);
          if (profile.lastPeriodDate) {
            const savedDate = new Date(profile.lastPeriodDate);
            setSelectedDate(savedDate);
            // Auto-navigate calendar to the month of the saved date
            setCurrentDate(new Date(savedDate)); 
          }
          if (profile.cycleLength) setCycleLength(profile.cycleLength);
        } catch (error) {
          console.error("Failed to load cycle data");
        } finally {
          setLoading(false);
        }
      }
    };
    loadData();
  }, [userId]);

  // 2. SAVE DATA ON CLICK
  const handleDateClick = async (day: number) => {
    // Construct new date object
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    // Optimistic Update
    setSelectedDate(newDate);

    if (userId) {
      try {
        await updateCycleData(userId, newDate, cycleLength);
      } catch (error) {
        console.error("Failed to save cycle data");
      }
    }
  };

  // --- CALENDAR LOGIC ---
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  // PREDICTION ENGINE
  const getDayStatus = (day: number) => {
    if (!selectedDate) return null;

    // We need to compare specific dates, not just numbers
    const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    // Difference in days between checkDate and the selected period start date
    const diffTime = checkDate.getTime() - selectedDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    // We use modulo to predict future cycles based on cycleLength
    // Formula: (Day Difference) % CycleLength
    // Note: We only predict for future/positive dates
    if (diffDays < 0) return null;

    const dayInCycle = diffDays % cycleLength;

    // 1. Period (Days 0-4 of cycle)
    if (dayInCycle >= 0 && dayInCycle < 5) return { type: "period", label: "🩸" };
    
    // 2. Fertile Window (Days 10-15 of cycle)
    if (dayInCycle >= 10 && dayInCycle <= 15) return { type: "fertile", label: "🌿" };
    
    // 3. Ovulation (Day 14)
    if (dayInCycle === 14) return { type: "ovulation", label: "✨" };

    return null;
  };

  if (loading) return <div className="p-10 text-center">Loading Tracker...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
         <div className="inline-flex items-center justify-center p-3 bg-pink-100 dark:bg-pink-900/30 rounded-full mb-4 text-pink-500">
           <Droplet size={32} />
         </div>
         <h2 className="text-2xl font-bold text-sage-900 dark:text-white mb-2">Cycle Tracker</h2>
         <p className="text-sage-600 dark:text-sage-400">
           Select the <span className="font-bold text-pink-500">first day</span> of your last period.
         </p>
      </div>

      {/* CONTROLS */}
      <div className="flex justify-between items-center mb-6 bg-sage-50 dark:bg-gray-700 p-4 rounded-2xl border border-sage-200 dark:border-gray-600">
         <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))} className="p-2 hover:bg-white dark:hover:bg-gray-600 rounded-full transition shadow-sm">
           <ChevronLeft className="text-sage-700 dark:text-white" />
         </button>
         
         <div className="flex flex-col items-center">
           <span className="font-bold text-xl text-sage-800 dark:text-white">{monthName}</span>
           <span className="text-xs text-gray-500 font-medium">Cycle Length: {cycleLength} Days</span>
         </div>

         <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))} className="p-2 hover:bg-white dark:hover:bg-gray-600 rounded-full transition shadow-sm">
           <ChevronRight className="text-sage-700 dark:text-white" />
         </button>
      </div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-2 mb-8 text-center bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-sage-100 dark:border-sage-800">
        {['S','M','T','W','T','F','S'].map(d => (
          <div key={d} className="text-xs font-bold text-sage-400 dark:text-sage-500 py-2 uppercase tracking-wider">{d}</div>
        ))}
        
        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const status = getDayStatus(day);
          
          // Check if this specific day is the selected start date
          const isSelected = selectedDate && 
                             selectedDate.getDate() === day && 
                             selectedDate.getMonth() === currentDate.getMonth() &&
                             selectedDate.getFullYear() === currentDate.getFullYear();

          return (
            <motion.button
              key={day}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleDateClick(day)}
              className={`
                relative h-12 rounded-xl flex items-center justify-center text-sm font-bold transition-all border
                ${isSelected 
                  ? "bg-pink-500 text-white shadow-lg shadow-pink-200 border-pink-500 z-10" 
                  : "bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-transparent hover:border-sage-300"}
                
                ${status?.type === "period" && !isSelected ? "bg-pink-50 text-pink-700 dark:bg-pink-900/20 dark:text-pink-200 border-pink-100" : ""}
                ${status?.type === "fertile" ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-200 border-green-100" : ""}
                ${status?.type === "ovulation" ? "ring-2 ring-yellow-400 z-10" : ""}
              `}
            >
              {day}
              {status && (
                <span className="absolute -bottom-1.5 text-[10px]">{status.label}</span>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* LEGEND */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-600 dark:text-gray-400 bg-sage-50 dark:bg-gray-900/50 p-4 rounded-xl">
        <span className="flex items-center gap-2"><span className="w-3 h-3 bg-pink-500 rounded-full"></span> Period</span>
        <span className="flex items-center gap-2"><span className="w-3 h-3 bg-green-400 rounded-full"></span> Fertile Window</span>
        <span className="flex items-center gap-2"><span className="w-3 h-3 bg-yellow-400 rounded-full"></span> Ovulation</span>
      </div>
    </div>
  );
};

export default CycleTracker;