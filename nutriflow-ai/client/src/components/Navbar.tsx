 
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Sun, Moon, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // --- AUTH LOGIC ---
  const user = JSON.parse(localStorage.getItem("userInfo") || "null");

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
    window.location.reload(); // Reload to update UI immediately
  };
  // ------------------

  // Dark Mode Toggle Logic
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  // HIGH CONTRAST LINK STYLES
  const linkStyle = (path: string) => {
    const active = location.pathname === path;
    return `text-lg font-bold transition-colors duration-200 ${
      active 
        ? "text-sage-900 dark:text-white border-b-2 border-sage-600" // Active
        : "text-gray-600 dark:text-gray-300 hover:text-sage-700 dark:hover:text-sage-200" // Inactive
    }`;
  };

  return (
    <nav className="fixed w-full z-50 bg-sage-50 dark:bg-gray-900 border-b border-sage-200 dark:border-sage-800 transition-colors duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2">
             <span className="text-3xl">🌿</span>
             <span className="text-2xl font-black tracking-tight text-sage-900 dark:text-white">
               NutriFlow
             </span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={linkStyle("/")}>Home</Link>
            <Link to="/about" className={linkStyle("/about")}>About</Link>
            <Link to="/library" className={linkStyle("/library")}>Library</Link>
            <Link to="/dashboard" className={linkStyle("/dashboard")}>Dashboard</Link>
            
            {/* NEW: PROFILE LINK (Only if logged in) */}
            {user && (
              <Link to="/profile" className={linkStyle("/profile")}>Profile</Link>
            )}
            
            {/* TOGGLE SWITCH */}
            <button 
              onClick={() => setIsDark(!isDark)} 
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-yellow-300 transition-colors"
              title="Toggle Dark Mode"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* --- AUTH BUTTONS (CONDITIONAL) --- */}
            {user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-gray-300 dark:border-gray-700">
                <div className="flex flex-col text-right">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Welcome back,</span>
                  <span className="text-sm font-bold text-sage-900 dark:text-white leading-none">
                    {user.name.split(" ")[0]}
                  </span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="px-6 py-2.5 bg-sage-700 text-white rounded-xl font-bold hover:bg-sage-800 transition">
                Login
              </Link>
            )}
            {/* ---------------------------------- */}

          </div>

          {/* MOBILE MENU BTN */}
          <div className="md:hidden flex items-center gap-4">
             <button onClick={() => setIsDark(!isDark)} className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full">
               {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
             </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 dark:text-white">
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col text-center">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-xl font-medium text-gray-900 dark:text-white">Home</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="text-xl font-medium text-gray-900 dark:text-white">About</Link>
              <Link to="/library" onClick={() => setIsOpen(false)} className="text-xl font-medium text-gray-900 dark:text-white">Library</Link>
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-xl font-medium text-gray-900 dark:text-white">Dashboard</Link>
              
              {/* NEW: MOBILE PROFILE LINK */}
              {user && (
                <Link to="/profile" onClick={() => setIsOpen(false)} className="text-xl font-medium text-gray-900 dark:text-white">Profile</Link>
              )}
              
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                {user ? (
                  <div className="space-y-3">
                    <p className="text-sage-600 dark:text-sage-400">Signed in as <span className="font-bold text-sage-900 dark:text-white">{user.name}</span></p>
                    <button 
                      onClick={handleLogout} 
                      className="w-full py-3 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-300 font-bold rounded-xl"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link to="/login" onClick={() => setIsOpen(false)} className="block w-full py-3 bg-sage-700 text-white rounded-xl font-bold">
                    Login
                  </Link>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;