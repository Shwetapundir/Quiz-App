import React from "react";
import { useNavigate } from "react-router-dom";

export default function Results() {
  const navigate = useNavigate();
  const raw = localStorage.getItem("quiz.lastResult");
  if (!raw) {
    return (
      <div className="mx-auto max-w-lg text-center p-6 bg-white rounded shadow">
        <p className="mb-4">No result found. Start a quiz first.</p>
        <div className="flex justify-center gap-3">
          <button onClick={() => navigate("/")} className="px-4 py-2 border rounded">Home</button>
          <button onClick={() => navigate("/leaderboard")} className="px-4 py-2 bg-blue-600 text-white rounded">Leaderboard</button>
        </div>
      </div>
    );
  }

  const lastResult = JSON.parse(raw);
  const { score, total, answers, dateLabel } = lastResult;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="p-6 bg-white rounded shadow">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Quiz Finished 🎉</h2>
            <p className="text-sm text-gray-600">Date: {dateLabel}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold">{score}/{total}</div>
            <div className="text-sm text-gray-600">Your Score</div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {answers.map((a, i) => (
            <div key={i} className={`p-3 rounded ${a.isCorrect ? "bg-green-50 border-green-200" : a.selected === "⏳ Not Answered" ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200"} border`}>
              <div className="font-semibold">Q{i + 1}. {a.question}</div>
              <div className="mt-1">Your answer: <span className="font-medium">{a.selected}</span></div>
              {!a.isCorrect && <div className="text-sm mt-1">Correct answer: <span className="font-medium">{a.correctAnswer}</span></div>}
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between">
          <div className="flex gap-3">
            <button onClick={() => navigate("/")} className="px-4 py-2 border rounded">Home</button>
            <button onClick={() => navigate("/leaderboard")} className="px-4 py-2 bg-blue-600 text-white rounded">Leaderboard</button>
          </div>
          <button onClick={() => { navigate("/"); }} className="px-4 py-2 bg-green-600 text-white rounded">Restart Quiz</button>
        </div>
      </div>
    </div>
  );
}
