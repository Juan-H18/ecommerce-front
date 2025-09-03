import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthRPage from "./pages/AuthR";
import AuthLPage from "./pages/AuthL";
import HomePage from "./pages/Home";
import AdminPanel from "./pages/AdminPanel"
import Productos from "./pages/Productos"
import Ordenes from "./pages/Ordenes";
import AppNavbar from "./components/Navbar";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <Router>
      {isAuthenticated && <AppNavbar onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/login" />}
        />
        <Route path="/register" element={<AuthRPage onAuthSuccess={handleAuthSuccess} />} />
        <Route path="/login" element={<AuthLPage onAuthSuccess={handleAuthSuccess} />} />
        <Route
          path="/home"
          element={isAuthenticated ? <HomePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/productos"
          element={isAuthenticated ? <Productos /> : <Navigate to="/login" />}
        />
        <Route
          path="/admin"
          element={isAuthenticated ? <AdminPanel /> : <Navigate to="/login" />}
        />
          <Route
          path="/ordenes"
          element={isAuthenticated ? <Ordenes /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
};

export default App;
