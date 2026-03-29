/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Heart, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { useRef } from "react";

const LandingPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-[#fdfdfb] dark:bg-gray-950 transition-colors duration-700">
      
      {/* --- 1. DYNAMIC BACKGROUND ENGINE --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 45, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-sage-200/40 dark:bg-sage-800/30 blur-[140px] rounded-full" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, -45, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] -right-[10%] w-[50%] h-[50%] bg-earth-200/30 dark:bg-earth-800/20 blur-[120px] rounded-full" 
        />
      </div>

      {/* --- 2. HERO SECTION --- */}
      <section className="relative pt-32 md:pt-48 pb-20 md:pb-32 px-6 z-10">
        <motion.div style={{ y, opacity }} className="max-w-6xl mx-auto text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
            className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/60 dark:bg-gray-900/60 border border-sage-300 dark:border-sage-700 mb-8 md:mb-10 backdrop-blur-md shadow-sm"
          >
            <Sparkles size={16} className="text-sage-600 dark:text-sage-400 animate-pulse" />
            <span className="text-sage-950 dark:text-sage-50 text-[11px] font-black uppercase tracking-[0.2em]">
              The Future of Bio-Individual Wellness
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1.2 }}
            className="text-5xl md:text-7xl lg:text-[8rem] font-black text-sage-950 dark:text-white leading-[0.9] tracking-tighter mb-8 md:mb-12"
          >
            Sync Your <br className="hidden md:block" />
            <span className="italic font-serif text-sage-700 dark:text-sage-300">Biological</span> Rhythm.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1.2, delay: 0.1 }}
            className="text-xl md:text-2xl text-sage-900 dark:text-sage-50 max-w-3xl mx-auto mb-12 md:mb-16 font-medium leading-relaxed"
          >
            Your body isn't linear, so your health tech shouldn't be either. NutriFlow adapts to your hormone phases in real-time.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-5"
          >
            <Link to="/dashboard" className="w-full sm:w-auto group relative px-10 py-5 md:px-12 md:py-6 bg-sage-950 dark:bg-white text-white dark:text-sage-950 rounded-2xl font-bold text-lg md:text-xl overflow-hidden transition-shadow hover:shadow-[0_15px_40px_rgba(50,70,50,0.3)] dark:hover:shadow-[0_15px_40px_rgba(255,255,255,0.2)]">
              <div className="absolute inset-0 bg-sage-700 dark:bg-sage-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center justify-center gap-3">
                Get Started Free <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* --- 3. PREMIUM CARDS SECTION --- */}
      <section className="relative z-10 py-24 px-6 bg-white/40 dark:bg-black/20 backdrop-blur-lg border-t border-sage-200 dark:border-sage-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-sage-950 dark:text-white tracking-tighter mb-4 md:mb-6 leading-tight">
                Designed for your <br className="hidden md:block"/> hormonal chemistry.
              </h2>
            </div>
            <p className="text-sage-800 dark:text-sage-200 text-lg md:text-xl max-w-md font-medium">
              We move beyond generic calorie counting to deliver precision nutrition based on your metabolic phase.
            </p>
          </div>

    <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            <FeatureCard 
              icon={<Heart size={24} />}
              title="Phase-Match AI"
              subtitle="[AI Optimized]"
              desc="Our Groq-powered engine rebuilds your meals based on current estrogen and progesterone levels. Optimized for your unique hormonal chemistry."
              linkText="Explore AI Plans"
              themeColor="text-rose-600 dark:text-rose-400"
              bgHex="#e11d48"
              delay={0.1}
              linkTo="/dashboard" // <-- Goes to Dashboard to use the AI
            />
            <FeatureCard 
              icon={<Zap size={24} />}
              title="Metabolic Reset"
              subtitle="[Targeted Routine]"
              desc="Target insulin resistance and inflammation with routines designed for PCOS and cycle health. Discover a sustainable, energy-focused approach."
              linkText="Discover Our Programs"
              themeColor="text-amber-600 dark:text-amber-400"
              bgHex="#f59e0b"
              delay={0.2}
              linkTo="/library" // <-- Goes to Library to read programs/blogs
            />
            <FeatureCard 
              icon={<ShieldCheck size={24} />}
              title="Science Backed"
              subtitle="[Clinically Developed]"
              desc="Developed with endocrinologists to ensure your fitness routine supports, not stresses, your body. Data-driven and expert-certified."
              linkText="Meet Our Team"
              themeColor="text-emerald-600 dark:text-emerald-400"
              bgHex="#10b981"
              delay={0.3}
              linkTo="/about" // <-- Goes directly to your new About Page!
            />
          </div>
        </div>
      </section>
    </div>
  );
};

// --- UPDATED CLICKABLE PREMIUM FEATURE CARD ---
// Replace the old FeatureCard at the bottom of LandingPage.tsx with this:

const FeatureCard = ({ icon, title, subtitle, desc, linkText, themeColor, bgHex, delay, linkTo = "/library" }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ type: "spring", stiffness: 50, damping: 15, delay }}
    whileHover={{ y: -8, scale: 1.02 }}
    className="relative group cursor-pointer" // Added cursor-pointer
  >
    {/* Wrapping everything in a Link so the whole card is clickable */}
    <Link to={linkTo} className="block relative overflow-hidden p-8 md:p-10 rounded-[2.5rem] bg-white dark:bg-gray-900 border border-sage-100 dark:border-gray-800 shadow-lg shadow-sage-200/50 dark:shadow-none transition-all h-full">
      
      {/* Soft Inner Gradient Blob */}
      <div 
        className="absolute -top-16 -left-16 w-64 h-64 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
        style={{ backgroundColor: bgHex }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex flex-col h-full">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-md" style={{ backgroundColor: bgHex }}>
          {icon}
        </div>

        <h3 className="text-2xl md:text-3xl font-black text-sage-950 dark:text-white mb-2 tracking-tight">{title}</h3>
        <p className={`text-sm font-bold mb-5 tracking-wide ${themeColor}`}>{subtitle}</p>

        <div className="flex gap-1.5 mb-6">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: bgHex }} />
          <div className="w-2.5 h-2.5 rounded-full opacity-30" style={{ backgroundColor: bgHex }} />
        </div>

        <p className="text-sage-800 dark:text-sage-300 text-base md:text-lg leading-relaxed font-medium mb-10 flex-grow">
          {desc}
        </p>

        <div className={`font-black flex items-center gap-2 group-hover:gap-4 transition-all ${themeColor}`}>
          {linkText} <ArrowRight size={18} />
        </div>
      </div>
    </Link>
  </motion.div>
);

export default LandingPage;