/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Heart, Calendar, Leaf } from "lucide-react";

const LandingPage = () => {
  return (
    // CHANGE: Added a gradient background (sage-50 to sage-100) instead of plain white
    <div className="min-h-screen bg-gradient-to-b from-sage-50 via-sage-100 to-white dark:from-sage-950 dark:via-sage-900 dark:to-black transition-colors duration-500">
      
      {/* 1. HERO SECTION */}
      <section className="pt-48 pb-24 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-sage-200/50 dark:bg-sage-800/50 border border-sage-300 dark:border-sage-700 mb-8 backdrop-blur-sm">
            <Leaf size={16} className="text-sage-700 dark:text-sage-300" />
            <span className="text-sage-800 dark:text-sage-200 text-sm font-bold uppercase tracking-wider">
              AI-Powered Hormonal Wellness
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black text-sage-900 dark:text-sage-50 leading-tight tracking-tight mb-8">
            Sync Your Life <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-600 to-earth-600 dark:from-sage-400 dark:to-earth-400">
              With Your Cycle.
            </span>
          </h1>

          <p className="text-2xl text-sage-700 dark:text-sage-300 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
            Your body isn't the same every day. Get personalized diet plans and workouts that adapt to your unique rhythm.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link to="/dashboard" className="px-10 py-5 bg-sage-800 dark:bg-sage-200 text-white dark:text-sage-900 rounded-2xl font-bold text-xl hover:bg-sage-900 dark:hover:bg-white transition-all transform hover:scale-105 shadow-xl shadow-sage-200 dark:shadow-none flex items-center justify-center gap-3">
              Start Your Journey <ArrowRight size={24} />
            </Link>
            <Link to="/about" className="px-10 py-5 bg-white/50 dark:bg-sage-900/50 text-sage-900 dark:text-white border-2 border-sage-200 dark:border-sage-700 rounded-2xl font-bold text-xl hover:bg-white dark:hover:bg-sage-800 transition-all backdrop-blur-sm">
              Learn More
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 2. FEATURES GRID */}
      <section className="py-24 relative overflow-hidden">
        {/* Decorative background blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-transparent to-sage-50/50 dark:to-sage-900/50 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Heart size={32} />}
              title="Cycle Syncing"
              desc="Nutrition and exercise that adapts to your Follicular, Ovulation, and Luteal phases."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Activity size={32} />}
              title="PCOS Management"
              desc="Specialized routines to manage insulin resistance and reduce inflammation."
              delay={0.4}
            />
            <FeatureCard 
              icon={<Calendar size={32} />}
              title="21-Day Reset"
              desc="A complete 3-week guided program to reset your hormonal baseline."
              delay={0.6}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="p-10 rounded-[2rem] bg-white dark:bg-sage-900/80 border border-sage-100 dark:border-sage-800 hover:border-sage-300 dark:hover:border-sage-600 hover:shadow-2xl hover:shadow-sage-100 dark:hover:shadow-none transition-all duration-300 group"
  >
    <div className="w-16 h-16 bg-sage-50 dark:bg-sage-800 rounded-2xl flex items-center justify-center text-sage-600 dark:text-sage-300 mb-6 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-sage-900 dark:text-white mb-4">{title}</h3>
    <p className="text-lg text-sage-600 dark:text-sage-400 leading-relaxed">{desc}</p>
  </motion.div>
);

export default LandingPage;