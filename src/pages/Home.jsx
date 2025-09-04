import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-4xl font-extrabold text-indigo-700 mb-6">
        Welcome to 🎯 Quiz Master
      </h2>
      <p className="text-lg text-gray-700 mb-8 max-w-xl">
        Test your knowledge across multiple topics. Challenge yourself, beat the
        timer ⏳, and secure your spot on the leaderboard 🏆.
      </p>
      <Link
        to="/quiz"
        className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
      >
        🚀 Start Quiz
      </Link>
    </div>
  );
}

export default Home;
