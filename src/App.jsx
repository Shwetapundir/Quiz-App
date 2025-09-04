import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Leaderboard from "./pages/Leaderboard";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
        {/* Navbar */}
        <nav className="p-4 bg-indigo-600 text-white shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-wide">🎯 Quiz Master</h1>
            <div className="flex gap-6">
              <Link
                to="/"
                className="hover:text-yellow-300 transition duration-200"
              >
                🏠 Home
              </Link>
              <Link
                to="/quiz"
                className="hover:text-yellow-300 transition duration-200"
              >
                📝 Quiz
              </Link>
              <Link
                to="/leaderboard"
                className="hover:text-yellow-300 transition duration-200"
              >
                🏆 Leaderboard
              </Link>
            </div>
          </div>
        </nav>

        {/* Pages */}
        <div className="container mx-auto py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/results" element={<Results />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

