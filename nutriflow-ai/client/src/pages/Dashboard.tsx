/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HealthForm from "../components/HealthForm";
import PlanDisplay from "../components/PlanDisplay";
import ResetProgram from "../components/ResetProgram"; 
import CycleTracker from "../components/CycleTracker";
import PlanHistory from "../components/PlanHistory"; 
import HabitTracker from "../components/HabitTracker"; 
import WeeklyProgress from "../components/WeeklyProgress"; 
import { Activity, Utensils, Droplet, History as HistoryIcon, BarChart3, Target, CheckCircle2 } from "lucide-react";

import { generatePlan, getWeeklyStats, adjustPlan } from "../services/api";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<"daily" | "challenge" | "tracker" | "history">("daily");
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [weeklyData, setWeeklyData] = useState<any[]>([]); 
  const [adjustment, setAdjustment] = useState("");
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // SUCCESS TOAST STATE
  
  const user = JSON.parse(localStorage.getItem("userInfo") || "{}");

  useEffect(() => {
    const loadStats = async () => {
      try {
        if (user._id) {
          const stats = await getWeeklyStats(user._id);
          setWeeklyData(stats || []);
        }
      } catch (error) {
        console.error("Failed to load weekly stats");
      }
    };
    loadStats();
  }, [user._id]);

  const handleHabitUpdate = (newWater: number) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    setWeeklyData((prev: any[]) => {
      const newData = [...prev];
      const dayIndex = newData.findIndex((d) => d.date === today);
      if (dayIndex !== -1) {
        newData[dayIndex] = { ...newData[dayIndex], water: newWater };
        return newData;
      } else {
        return [...newData, { date: today, water: newWater }];
      }
    });
  };

  const handleGenerate = async (data: any) => {
    setLoading(true);
    try {
      const result = await generatePlan(data);
      setPlan(result);
    } catch (error) {
      alert("Error generating plan. Please try again.");
    }
    setLoading(false);
  };

  // --- UPDATED ADJUSTMENT LOGIC WITH TOAST ---
  const handleAdjust = async () => {
    if (!adjustment || !plan) return;
    setIsAdjusting(true);
    try {
      const updatedPlan = await adjustPlan(plan, adjustment);
      setPlan(updatedPlan); // Replaces the old plan in state
      setAdjustment("");
      
      // Trigger Success Message
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000); // Hide after 3s
      
    } catch (error) {
      alert("Failed to adjust plan. Please try again.");
    } finally {
      setIsAdjusting(false);
    }
  };

  return (
    <div className="min-h-screen bg-sage-50 dark:bg-gray-900 pt-32 pb-20 px-4 transition-colors duration-300 relative">
      
      {/* SUCCESS TOAST MESSAGE */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-400"
          >
            <CheckCircle2 size={20} />
            <span className="font-bold">Plan Updated Successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto space-y-12"> 
        
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-4xl font-black text-sage-900 dark:text-white mb-2">
            Welcome back, <span className="text-sage-600 dark:text-sage-400">{user.name ? user.name.split(" ")[0] : "Friend"}</span>!
          </h1>
          <p className="text-sage-600 dark:text-sage-400 font-medium italic">"Your only limit is you."</p>
        </div>

        {/* AI PLAN SECTION */}
        <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 md:p-10 shadow-xl border border-sage-100 dark:border-sage-800">
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <TabButton label="Daily Plan" icon={<Utensils size={18}/>} active={activeTab === "daily"} onClick={() => setActiveTab("daily")} />
            <TabButton label="Plan History" icon={<HistoryIcon size={18}/>} active={activeTab === "history"} onClick={() => setActiveTab("history")} />
            <TabButton label="21-Day Reset" icon={<Activity size={18}/>} active={activeTab === "challenge"} onClick={() => setActiveTab("challenge")} />
            <TabButton label="Cycle Tracker" icon={<Droplet size={18}/>} active={activeTab === "tracker"} onClick={() => setActiveTab("tracker")} />
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "daily" && (
              <motion.div key="daily" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  {!plan ? (
                    <HealthForm onSubmit={handleGenerate} isLoading={loading} />
                  ) : (
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <button onClick={() => setPlan(null)} className="text-sage-600 font-bold underline">← New Search</button>
                        <span className="text-xs bg-sage-100 text-sage-700 px-3 py-1 rounded-full font-bold uppercase">Active Plan</span>
                      </div>
                      
                      {/* KEY ensures the component re-animates on update */}
                      <PlanDisplay key={JSON.stringify(plan)} plan={plan} />

                      {/* ADJUSTMENT BOX */}
                      <div className="mt-8 p-6 bg-sage-50 dark:bg-gray-700/50 rounded-2xl border-2 border-dashed border-sage-200 dark:border-gray-600">
                        <p className="text-sm font-bold text-sage-800 dark:text-sage-200 mb-3 flex items-center gap-2">
                          ✨ Personalize this plan
                        </p>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="e.g. 'I don't have eggs, swap breakfast' or 'Make it vegan'..." 
                            className="flex-1 p-3 rounded-xl border-none ring-1 ring-sage-200 focus:ring-2 focus:ring-sage-500 outline-none text-sm dark:bg-gray-800 dark:text-white"
                            value={adjustment}
                            onChange={(e) => setAdjustment(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAdjust()} // Enter to submit
                          />
                          <button 
                            onClick={handleAdjust}
                            disabled={isAdjusting || !adjustment}
                            className="bg-sage-800 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-sage-900 transition-all disabled:opacity-50 flex items-center gap-2"
                          >
                            {isAdjusting ? "Thinking..." : "Adjust"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
              </motion.div>
            )}
            {activeTab === "history" && <motion.div key="h"><PlanHistory /></motion.div>}
            {activeTab === "challenge" && <motion.div key="c"><ResetProgram /></motion.div>}
            {activeTab === "tracker" && <motion.div key="t"><CycleTracker /></motion.div>}
          </AnimatePresence>
        </section>

        {/* TRACKERS & PROGRESS */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 px-4">
            <Target className="text-sage-600" />
            <h2 className="text-2xl font-black text-sage-900 dark:text-white uppercase tracking-wider">Today's Discipline</h2>
          </div>
          <HabitTracker onUpdate={handleHabitUpdate} />
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 px-4">
            <BarChart3 className="text-sage-600" />
            <h2 className="text-2xl font-black text-sage-900 dark:text-white uppercase tracking-wider">Growth Insights</h2>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 border border-sage-100 dark:border-sage-800 shadow-xl">
            <WeeklyProgress data={weeklyData} />
          </div>
        </section>

      </div>
    </div>
  );
};

const TabButton = ({ label, icon, active, onClick }: any) => (
  <button onClick={onClick} className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${active ? "bg-sage-700 text-white shadow-lg scale-105" : "bg-white dark:bg-gray-800 text-sage-600 dark:text-sage-400 hover:bg-sage-50 dark:hover:bg-gray-700"}`}>
    {icon} {label}
  </button>
);

export default Dashboard;