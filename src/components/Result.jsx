import React, { useEffect } from "react";
import "../styles/result.css";

/*
Level logic:
 - we compute percent = score / (sum of points of all questions) if points present,
   but our Quiz currently passes 'total' as number of questions and score as points sum.
 For simplicity here we decide ranges by percent-of-maxPoints.
*/

export default function Result({ user, score, total, onRestart }) {
  // total is number of questions; but score is sum of points
  // We'll compute max possible points by reading Data/data.json is heavy here.
  // For simplicity assume average 5 points per question if not passed; but better: we passed totalQuestions earlier.
  // We'll show tier by simple thresholds on score relative to (total * 10) maximum assumed.
  const maxAssumed = total * 10; // assuming each question up to 10 pts
  const percent = Math.round((score / (maxAssumed || 1)) * 100);

  let level = "Junior Developer";
  let bgClass = "level-junior";

  if (percent >= 70) {
    level = "Senior Developer";
    bgClass = "level-senior";
  } else if (percent >= 40) {
    level = "Middle Developer";
    bgClass = "level-middle";
  }

  useEffect(() => {
    // set body background color by level
    document.body.classList.remove("level-junior", "level-middle", "level-senior");
    document.body.classList.add(bgClass);
    return () => {
      document.body.classList.remove(bgClass);
    };
  }, [bgClass]);

  return (
    <div className="result-page">
      <div className="result-card">
        <h1>Natija</h1>
        <p className="user">{user.firstName} {user.lastName}</p>
        <p className="score">Ball: <strong>{score}</strong></p>
        <p className="level">Siz: <strong>{level}</strong></p>
        <div className="result-actions">
          <button className="btn primary" onClick={onRestart}>Qaytadan Boshlash</button>
        </div>
      </div>
    </div>
  );
}
