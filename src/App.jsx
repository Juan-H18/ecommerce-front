import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AppNavbar from "./components/Navbar"; // 👈 importa tu navbar
import AuthPage from "./pages/Auth";
import HomePage from "./pages/Home";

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

  return (
    <Router>
      {/* ✅ Navbar solo aparece si el usuario está autenticado */}
      {isAuthenticated && <AppNavbar />}

      <Routes>
        {/* Ruta principal que redirige según la autenticación */}
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/home" /> : <Navigate to="/auth" />}
        />

        {/* AuthPage recibirá una función para notificar al padre */}
        <Route
          path="/auth"
          element={<AuthPage onAuthSuccess={handleAuthSuccess} />}
        />

        {/* Ruta protegida para el home */}
        <Route
          path="/home"
          element={isAuthenticated ? <HomePage /> : <Navigate to="/auth" />}
        />
      </Routes>
    </Router>
  );
};

export default App;
