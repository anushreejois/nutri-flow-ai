import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import your components
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import HealthLibrary from "./pages/HealthLibrary";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile"; // <--- Import the new Profile page
import ProtectedRoute from "./components/ProtectedRoute"; // <--- Import the Bouncer

function App() {
  return (
    <Router>
      <div className="font-sans antialiased text-gray-900 dark:text-gray-100 min-h-screen bg-sage-50 dark:bg-gray-900 transition-colors duration-300">
        
        {/* The Navbar stays on top of every page */}
        <Navbar />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          {/* --- LOCKED ROUTES (Only for Logged In Users) --- */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* --- NEW PROFILE ROUTE --- */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          {/* ----------------------------------------------- */}

          <Route path="/about" element={<About />} />
          <Route path="/library" element={<HealthLibrary />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;