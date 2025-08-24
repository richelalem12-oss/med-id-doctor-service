

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./components/Home";
import DoctorLogin from "./components/DoctorLogin";
import DoctorPortal from "./components/DoctorPortal";

function AppRoutes() {
  const [doctor, setDoctor] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (user) => {
    setDoctor(user);
    navigate("/portal");
  };
  const handleLogout = () => {
    setDoctor(null);
    navigate("/");
  };

  return (
    <Routes>
      <Route path="/" element={<Home onDoctorLogin={() => navigate('/login')} />} />
      <Route path="/login" element={<DoctorLogin onLogin={handleLogin} onBack={() => navigate('/')} />} />
      <Route path="/portal" element={<DoctorPortal user={doctor} onBack={handleLogout} />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
