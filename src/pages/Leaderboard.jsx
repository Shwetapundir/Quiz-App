import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Leaderboard() {
  const [board, setBoard] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const raw = localStorage.getItem("quiz.leaderboard");
    setBoard(raw ? JSON.parse(raw) : []);
  }, []);

  function clearBoard() {
    localStorage.removeItem("quiz.leaderboard");
    setBoard([]);
  }

  return (
    <div className="mx-auto max-w-lg">
      <div className="p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-2">Leaderboard</h2>
        <p className="text-sm text-gray-600 mb-4">Last attempts (most recent first)</p>

        {board.length ? (
          <ul className="space-y-2">
            {board.map((e) => (
              <li key={e.id} className="flex justify-between p-3 border rounded">
                <div className="text-sm">{e.date}</div>
                <div className="font-semibold">{e.score}/{e.total}</div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No entries yet.</p>
        )}

        <div className="mt-6 flex justify-between">
          <button onClick={() => navigate("/")} className="px-4 py-2 border rounded">Home</button>
          <div className="flex gap-2">
            <button onClick={clearBoard} className="px-4 py-2 border rounded">Clear</button>
            <button onClick={() => navigate("/quiz", { state: { count: 10, perQuestionSeconds: 30, source: "local" } })} className="px-4 py-2 bg-blue-600 text-white rounded">Play</button>
          </div>
        </div>
      </div>
    </div>
  );
}
