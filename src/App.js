import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentPage from "./pages/StudentPage";
import AdminPage from "./pages/AdminPage";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <Router>
      <ThemeToggle />
      <nav className="p-4 bg-gray-900 text-white flex gap-4">
        <Link to="/student" className="hover:underline">Student Panel</Link>
        <Link to="/admin" className="hover:underline">Admin Panel</Link>
      </nav>
      <Routes>
        <Route path="/student" element={<StudentPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<StudentPage />} />
      </Routes>
    </Router>
  );
}

export default App;
