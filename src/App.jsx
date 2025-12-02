import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Loader from "./components/Loader";

// Pages
import MetaTrade from "./pages/MetaTrade";
import IA from "./pages/IA";
import Dashboard from "./pages/Dashboard";
import Strategy from "./pages/Strategy";

function LayoutWrapper() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    setIsSidebarOpen(!mediaQuery.matches);

    const handleResize = (e) => {
      setIsSidebarOpen(!e.matches);
    };

    mediaQuery.addEventListener('change', handleResize);
    return () => mediaQuery.removeEventListener('change', handleResize);
  }, []);

  return (
    <>
      {/* Sidebar visible on all pages */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main content area with left margin for sidebar */}
      <div className="lg:ml-48 ml-0">
        {/* Navbar visible on all pages */}
        <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/metatrade" element={<MetaTrade />} />
          <Route path="/ia" element={<IA />} />
          <Route path="/strategy" element={<Strategy />} />

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <Router>
      {showLoader && <Loader onComplete={() => setShowLoader(false)} />}
      <LayoutWrapper />
    </Router>
  );
}

export default App;