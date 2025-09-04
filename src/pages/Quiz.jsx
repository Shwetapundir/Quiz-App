import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import allQuestions from "../data/questions";

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export default function Quiz() {
  const location = useLocation();
  const navigate = useNavigate();
  const { count = 10, perQuestionSeconds = 30, source = "local" } = location.state || {};

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(perQuestionSeconds);
  const [answers, setAnswers] = useState([]); // {question, selected, correctAnswer, isCorrect}
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  // load questions (local or API fallback -> local)
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        let qs = [];
        if (source === "api") {
          const res = await fetch(`https://opentdb.com/api.php?amount=${count}&type=multiple`);
          const data = await res.json();
          if (data?.results?.length) {
            const decode = (s) => {
              const t = document.createElement("textarea");
              t.innerHTML = s;
              return t.value;
            };
            qs = data.results.map((it) => ({
              question: decode(it.question),
              options: shuffle([decode(it.correct_answer), ...it.incorrect_answers.map(decode)]),
              answer: decode(it.correct_answer),
            }));
          } else {
            qs = shuffle(allQuestions).slice(0, count).map((q) => ({ ...q, options: shuffle(q.options) }));
          }
        } else {
          qs = shuffle(allQuestions).slice(0, count).map((q) => ({ ...q, options: shuffle(q.options) }));
        }
        setQuestions(qs);
      } catch (err) {
        // fallback to local questions
        setQuestions(shuffle(allQuestions).slice(0, count).map((q) => ({ ...q, options: shuffle(q.options) })));
      } finally {
        setLoading(false);
        setCurrent(0);
        setTimeLeft(perQuestionSeconds);
        setAnswers([]);
        setScore(0);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, source]);

  // reset timer on current change
  useEffect(() => {
    setTimeLeft(perQuestionSeconds);
  }, [current, perQuestionSeconds]);

  // countdown timer
  useEffect(() => {
    if (loading) return;
    if (timeLeft <= 0) {
      submitAnswer(null); // auto-submit as skipped
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, loading]);

  function submitAnswer(option) {
    // build the answer object for current question
    const q = questions[current];
    const selected = option ?? "⏳ Not Answered";
    const isCorrect = option === q.answer;
    const newAnswer = { question: q.question, selected, correctAnswer: q.answer, isCorrect };

    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    const newScore = score + (isCorrect ? 1 : 0);
    setScore(newScore);

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      // finalize: save last result and update leaderboard in localStorage, then navigate to /results
      const lastResult = { date: new Date().toISOString(), dateLabel: new Date().toLocaleString(), score: newScore, total: questions.length, answers: newAnswers };
      localStorage.setItem("quiz.lastResult", JSON.stringify(lastResult));

      const lbRaw = localStorage.getItem("quiz.leaderboard");
      const lb = lbRaw ? JSON.parse(lbRaw) : [];
      const entry = { id: Date.now(), date: lastResult.dateLabel, score: lastResult.score, total: lastResult.total };
      const updated = [entry, ...lb].slice(0, 20);
      localStorage.setItem("quiz.leaderboard", JSON.stringify(updated));

      navigate("/results");
    }
  }

  if (loading) return <div className="text-center">Loading questions…</div>;
  if (!questions.length) return <div className="text-center">No questions available.</div>;

  const q = questions[current];

  return (
    <div className="mx-auto max-w-2xl">
      <div className="p-6 bg-white rounded shadow">
        {/* progress */}
        <div className="mb-3">
          <div className="w-full bg-gray-200 h-2 rounded">
            <div className="h-2 bg-green-500 rounded" style={{ width: `${((current) / questions.length) * 100}%` }} />
          </div>
          <div className="flex justify-between text-sm mt-2">
            <div>Question {current + 1} / {questions.length}</div>
            <div className="text-yellow-600 font-medium">⏰ {timeLeft}s</div>
          </div>
        </div>

        <h2 className="text-lg font-semibold mb-4">{q.question}</h2>

        <div className="space-y-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => submitAnswer(opt)}
              className="w-full text-left px-3 py-2 border rounded hover:bg-gray-50"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
