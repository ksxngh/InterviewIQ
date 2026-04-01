import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./styles/global.css";
import { TopNav } from "./components/UI";
import Home from "./pages/Home";
import Generate from "./pages/Generate";
import Workspace from "./pages/Workspace";
import Dashboard from "./pages/Dashboard";
import { getProgress } from "./api";

function AppShell() {
  const location = useLocation();
  const [totalAttempts, setTotalAttempts] = useState(0);
  const isWorkspace = location.pathname === "/workspace";

  // Refresh attempt count when navigating away from workspace
  useEffect(() => {
    getProgress()
      .then(d => setTotalAttempts(d.total_attempts || 0))
      .catch(() => {});
  }, [location.pathname]);

  return (
    <>
      {!isWorkspace && (
        <TopNav activePath={location.pathname} attempts={totalAttempts} />
      )}
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/generate"  element={<Generate />} />
        <Route path="/workspace" element={<Workspace />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
