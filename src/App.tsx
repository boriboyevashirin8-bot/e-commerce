import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import { useState } from "react";

// 🧩 Foydalanuvchi ma’lumotlari uchun interface
export interface User {
  email: string;
  role: "admin" | "user";
  token?: string;
}

function App() {
  // LocalStorage orqali foydalanuvchi ma’lumotini olish
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  // Logout funksiyasi
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>
      {/* Navbar faqat login bo‘lgan paytda chiqadi */}
      {user && <Navbar user={user} onLogout={handleLogout} />}

      <div className="container mt-4">
        <Routes>
          {/* Asosiy sahifa */}
          <Route
            path="/"
            element={
              user ? (
                <Navigate to={user.role === "admin" ? "/dashboard" : "/products"} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Login va Register */}
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />

          {/* User sahifalari */}
          <Route
            path="/products"
            element={user ? <Products /> : <Navigate to="/login" />}
          />
          <Route
            path="/orders"
            element={user ? <Orders /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={user ? <Profile user={user} /> : <Navigate to="/login" />}
          />

          {/* Admin sahifasi */}
          <Route
            path="/dashboard"
            element={
              user && user.role === "admin" ? (
                <Dashboard />
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;




