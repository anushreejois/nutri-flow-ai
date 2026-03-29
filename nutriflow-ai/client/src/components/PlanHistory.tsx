/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, ChevronRight, FileText, Loader2 } from "lucide-react";
import { getPlanHistory } from "../services/api";

const PlanHistory = () => {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
      if (userInfo._id) {
        try {
          const data = await getPlanHistory(userInfo._id);
          setPlans(data);
        } catch (error) {
          console.error("Failed to fetch history:", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchHistory();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20 text-sage-500">
      <Loader2 className="animate-spin mb-4" size={40} />
      <p>Retrieving your health journey...</p>
    </div>
  );

  if (plans.length === 0) return (
    <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-sage-200 dark:border-gray-700">
      <FileText className="mx-auto mb-4 text-sage-300" size={48} />
      <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">No plans found yet</h3>
      <p className="text-sage-500">Generate your first AI plan to see it here!</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black text-sage-900 dark:text-white mb-6">Past AI Recommendations</h2>
      
      <div className="grid gap-4">
        {plans.map((plan) => (
          <motion.div
            key={plan._id}
            whileHover={{ x: 5 }}
            className="p-5 bg-white dark:bg-gray-800 rounded-2xl border border-sage-100 dark:border-gray-700 shadow-sm flex items-center justify-between cursor-pointer group hover:border-sage-400 transition-all"
            onClick={() => setSelectedPlan(plan === selectedPlan ? null : plan)}
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage-50 dark:bg-sage-900/30 rounded-xl text-sage-600 dark:text-sage-400">
                <Calendar size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white">
                  {new Date(plan.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
                <p className="text-sm text-sage-500">Goal: {plan.formData.goal}</p>
              </div>
            </div>
            <ChevronRight className={`text-sage-300 transition-transform ${selectedPlan === plan ? 'rotate-90' : ''}`} />
          </motion.div>
        ))}
      </div>

      {/* Basic Modal/Expand view for the plan details */}
      {selectedPlan && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-6 bg-sage-900 text-white rounded-3xl shadow-2xl"
        >
          <h4 className="font-black text-xl mb-4 text-sage-300 underline">Saved Recommendation</h4>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed overflow-x-auto">
            {/* We parse the string we saved in the DB */}
            {typeof selectedPlan.aiResponse === 'string' 
              ? JSON.stringify(JSON.parse(selectedPlan.aiResponse), null, 2) 
              : "Detailed view coming soon..."}
          </pre>
        </motion.div>
      )}
    </div>
  );
};

export default PlanHistory;