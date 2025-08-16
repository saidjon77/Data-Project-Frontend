import React, { useState, useEffect } from "react";
import Register from "./components/Register";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import ThemeToggle from "./components/ThemeToggle";
import "./styles/global.css";

export default function App() {
  const [stage, setStage] = useState("register"); // register | quiz | result
  const [user, setUser] = useState(null); // { firstName, lastName }
  const [finalScore, setFinalScore] = useState(0);
  const [questionsCount, setQuestionsCount] = useState(0);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    // set body class for theme
    document.documentElement.className = theme === "dark" ? "dark_mode" : "";
    localStorage.setItem("theme", theme);
  }, [theme]);

  const onStart = (userObj, totalQuestions) => {
    setUser(userObj);
    setQuestionsCount(totalQuestions || 0);
    setStage("quiz");
  };

  const onFinish = (score, total) => {
    setFinalScore(score);
    setQuestionsCount(total);
    setStage("result");
    // set background by level (handled in Result)
  };

  const onRestart = () => {
    setStage("register");
    setUser(null);
    setFinalScore(0);
  };

  return (
    <div className="app-root">
      <ThemeToggle theme={theme} setTheme={setTheme} />
      {stage === "register" && <Register onStart={onStart} />}
      {stage === "quiz" && user && (
        <Quiz user={user} onFinish={onFinish} />
      )}
      {stage === "result" && (
        <Result user={user} score={finalScore} total={questionsCount} onRestart={onRestart} />
      )}
    </div>
  );
}
