import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { useEffect } from "react";
import { api } from "./api/api";

const App: React.FC = () => {
  const token = localStorage.getItem("token");

  useEffect(() => {
  api.get("/test")
    .then(res => console.log("Backend says:", res.data))
    .catch(err => console.error("Error connecting to backend:", err));
}, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={token ? <Dashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
};



export default App;
