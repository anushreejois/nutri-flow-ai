/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ShieldAlert, HeartPulse, CheckCircle } from "lucide-react";

// --- DATA: The Medical Info ---
const healthData = {
  women: [
    {
      id: "pcos",
      title: "PCOS (Polycystic Ovary Syndrome)",
      what: "A hormonal disorder causing enlarged ovaries with small cysts on the outer edges. It creates an imbalance of reproductive hormones.",
      avoid: "Reduce processed sugars, refined carbs, and sedentary lifestyle. Avoid endocrine disruptors (plastics).",
      balance: "Seed cycling, consistent sleep schedule, and low-impact weighted workouts.",
      cure: "No absolute cure, but highly manageable. Metformin, inositol supplements, and strict lifestyle changes can reverse symptoms."
    },
    {
      id: "thyroid",
      title: "Hypothyroidism (Underactive Thyroid)",
      what: "The thyroid gland doesn't create enough thyroid hormone, leading to fatigue, weight gain, and cold sensitivity.",
      avoid: "Goitrogens (raw broccoli/kale) in excess, soy products, and chronic stress.",
      balance: "Selenium-rich foods (Brazil nuts), iodine intake, and regular exercise.",
      cure: "Thyroid hormone replacement therapy (Levothyroxine) and diet management."
    }
  ],
  men: [
    {
      id: "cardio",
      title: "Cardiovascular Health (Hypertension)",
      what: "High blood pressure forces the heart to work harder to pump blood, risking heart attack or stroke.",
      avoid: "High sodium diets, excessive alcohol, smoking, and high-stress environments.",
      balance: "Regular cardio (150 mins/week), potassium-rich foods, and stress management.",
      cure: "Lifestyle changes often reverse it. Medication (beta-blockers) may be needed."
    },
    {
      id: "testosterone",
      title: "Low Testosterone (Low T)",
      what: "A decrease in the male sex hormone, causing fatigue, muscle loss, and mood changes.",
      avoid: "Sleep deprivation, excessive plastic use (BPAs), and extreme calorie deficits.",
      balance: "Heavy compound lifting (squats/deadlifts), Vitamin D, and Zinc supplements.",
      cure: "Testosterone Replacement Therapy (TRT) if clinically low; otherwise lifestyle optimization."
    }
  ]
};

const HealthLibrary = () => {
  const [activeTab, setActiveTab] = useState<"women" | "men">("women");

  return (
    <div className="min-h-screen bg-sage-50 dark:bg-gray-900 pt-32 pb-20 px-4 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-sage-900 dark:text-white mb-4">Health Library</h1>
          <p className="text-sage-600 dark:text-sage-400">Understanding common conditions and how to manage them.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-4 mb-12">
          <TabButton label="Women's Health" isActive={activeTab === "women"} onClick={() => setActiveTab("women")} />
          <TabButton label="Men's Health" isActive={activeTab === "men"} onClick={() => setActiveTab("men")} />
        </div>

        {/* Content Area */}
        <motion.div layout className="space-y-6">
          <AnimatePresence mode="wait">
            {healthData[activeTab].map((item) => (
              <ExpandableCard key={item.id} data={item} />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const TabButton = ({ label, isActive, onClick }: any) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
      isActive 
        ? "bg-sage-600 text-white shadow-lg scale-105" 
        : "bg-white dark:bg-gray-800 text-sage-600 dark:text-sage-400 hover:bg-sage-100 dark:hover:bg-gray-700"
    }`}
  >
    {label}
  </button>
);

const ExpandableCard = ({ data }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      layout 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white dark:bg-gray-800 rounded-3xl border border-sage-100 dark:border-sage-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Card Header (Click to Expand) */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full text-left p-6 flex justify-between items-center"
      >
        <h3 className="text-xl font-bold text-sage-800 dark:text-white flex items-center gap-3">
          <Activity className="text-sage-500" />
          {data.title}
        </h3>
        <span className={`text-sage-400 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-8 border-t border-sage-50 dark:border-gray-700"
          >
            <div className="pt-4 space-y-6">
              <InfoSection icon={<ShieldAlert className="text-red-500"/>} title="What is it?" text={data.what} />
              <InfoSection icon={<ShieldAlert className="text-orange-500"/>} title="How to Avoid?" text={data.avoid} />
              <InfoSection icon={<HeartPulse className="text-blue-500"/>} title="How to Balance?" text={data.balance} />
              <InfoSection icon={<CheckCircle className="text-green-500"/>} title="Treatment / Cure" text={data.cure} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const InfoSection = ({ icon, title, text }: any) => (
  <div className="flex gap-4">
    <div className="mt-1">{icon}</div>
    <div>
      <h4 className="font-bold text-gray-900 dark:text-gray-200 text-sm uppercase tracking-wide mb-1">{title}</h4>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{text}</p>
    </div>
  </div>
);

export default HealthLibrary;