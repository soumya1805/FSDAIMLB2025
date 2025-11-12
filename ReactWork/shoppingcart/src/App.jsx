import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// ✅ Correct imports (names must match exactly with file names)
import Login from "./Components/login";
import Registration from "./Components/Registration";
import Dashboard from "./Components/Dashboard";
import MainLayout from "./Components/Mainlayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/mainlayout" element={<MainLayout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
