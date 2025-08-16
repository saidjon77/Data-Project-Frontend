import React, { useState, useEffect } from "react";
import "../styles/quiz.css";
import questionsData from "../Data/data.json";

function simpleHighlight(code) {
  if (!code) return "";
  const esc = (s) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  let html = esc(code);
  html = html.replace(
    /(".*?"|'.*?'|`.*?`)/g,
    '<span class="token string">$1</span>'
  );
  const keywords =
    /\b(function|return|const|let|var|if|else|for|while|switch|case|break|new|class|try|catch|throw)\b/g;
  html = html.replace(keywords, '<span class="token keyword">$1</span>');
  html = html.replace(/\b(\d+)\b/g, '<span class="token number">$1</span>');
  html = html.replace(/(\/\/.*?$)/gm, '<span class="token comment">$1</span>');
  return html;
}

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function Quiz({ user, onFinish }) {
  const [questionCount, setQuestionCount] = useState(10);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const shuffled = shuffleArray(questionsData).slice(0, questionCount);
    setQuestions(shuffled);
    setIndex(0);
    setScore(0);
    setSelected(null);
    setLocked(false);
  }, [questionCount]);

  if (questions.length === 0)
    return <div className="quiz-empty">Savollar topilmadi.</div>;

  const q = questions[index];
  const shuffledOptions = shuffleArray(q.options);

  const handleSelect = (opt) => {
    if (locked) return;
    setSelected(opt);
    setLocked(true);
    if (String(opt) === String(q.answer)) {
      setScore((s) => s + (q.points || 1));
    }
  };

  const handleNext = () => {
    if (!locked) {
      alert("Iltimos, javobni tanlang.");
      return;
    }
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
      setLocked(false);
    } else {
      onFinish(score, questions.length);
    }
  };

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <div>
          <h2>
            Salom, {user.firstName} {user.lastName}!
          </h2>
          <p className="progress">
            Savol {index + 1} / {questions.length} · Ball: {score}
          </p>
        </div>

        <div className="question-count">
          <label>Savollar soni: </label>
          <select
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      <div className="question-card">
        <h3 className="q-title">{q.question}</h3>

        {q.code && (
          <pre
            className="code-block"
            dangerouslySetInnerHTML={{ __html: simpleHighlight(q.code) }}
          />
        )}

        <div className="options">
          {shuffledOptions.map((opt, i) => {
            const isCorrect = String(opt) === String(q.answer);
            const isSelected =
              selected !== null && String(opt) === String(selected);
            let cls = "option";
            if (locked) {
              if (isCorrect) cls += " correct";
              else if (isSelected && !isCorrect) cls += " wrong";
            }
            return (
              <button
                key={i}
                className={cls}
                onClick={() => handleSelect(opt)}
                disabled={locked}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="quiz-actions">
          <button className="btn next" onClick={handleNext}>
            {index + 1 < questions.length ? "Keyingi" : "Natija"}
          </button>
        </div>
      </div>
    </div>
  );
}
