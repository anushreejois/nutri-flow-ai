/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Utensils, Droplet } from "lucide-react";
import HealthForm from "../components/HealthForm";
import PlanDisplay from "../components/PlanDisplay";
import ResetProgram from "../components/ResetProgram"; 
import CycleTracker from "../components/CycleTracker"; // <--- Imported

import { generatePlan } from "../services/api";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<"daily" | "challenge" | "tracker">("daily");
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // --- GET USER INFO ---
  const user = JSON.parse(localStorage.getItem("userInfo") || "{}");

  // --- API CALL (For Daily Plan) ---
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

  return (
    <div className="min-h-screen bg-sage-50 dark:bg-gray-900 pt-32 pb-20 px-4 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        
        {/* DASHBOARD HEADER - PERSONALIZED */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-black text-sage-900 dark:text-white mb-2">
            Welcome back, <span className="text-sage-600 dark:text-sage-400">{user.name ? user.name.split(" ")[0] : "Friend"}</span>!
          </h1>
          <p className="text-sage-600 dark:text-sage-400">Manage your nutrition, cycle, and habits in one place.</p>
        </div>

        {/* TAB NAVIGATION */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <TabButton label="Daily Plan" icon={<Utensils size={18}/>} active={activeTab === "daily"} onClick={() => setActiveTab("daily")} />
          <TabButton label="21-Day Reset" icon={<Activity size={18}/>} active={activeTab === "challenge"} onClick={() => setActiveTab("challenge")} />
          <TabButton label="Cycle Tracker" icon={<Droplet size={18}/>} active={activeTab === "tracker"} onClick={() => setActiveTab("tracker")} />
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-10 shadow-xl border border-sage-100 dark:border-sage-800 min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: DAILY PLAN */}
            {activeTab === "daily" && (
              <motion.div key="daily" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  {!plan ? (
                    <HealthForm onSubmit={handleGenerate} isLoading={loading} />
                  ) : (
                    <div className="space-y-6">
                      <button onClick={() => setPlan(null)} className="text-sage-600 dark:text-sage-400 font-bold underline hover:text-sage-800">← Generate New Plan</button>
                      <PlanDisplay plan={plan} />
                    </div>
                  )}
              </motion.div>
            )}

            {/* TAB 2: 21-DAY RESET (DB Connected) */}
            {activeTab === "challenge" && (
              <motion.div key="challenge" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <ResetProgram />
              </motion.div>
            )}

            {/* TAB 3: CYCLE TRACKER (DB Connected) */}
            {activeTab === "tracker" && (
              <motion.div key="tracker" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <CycleTracker />
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// Helper for Tabs
const TabButton = ({ label, icon, active, onClick }: any) => (
  <button onClick={onClick} className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${active ? "bg-sage-700 text-white shadow-lg scale-105" : "bg-white dark:bg-gray-800 text-sage-600 dark:text-sage-400 hover:bg-sage-50 dark:hover:bg-gray-700"}`}>
    {icon} {label}
  </button>
);

export default Dashboard;