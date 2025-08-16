import React from "react";
import "../styles/global.css"; // small styles for button are here

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <div className="theme-toggle-wrap" aria-hidden>
      <button
        className={`theme-toggle-btn ${theme === "dark" ? "dark" : "light"}`}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        title={theme === "dark" ? "Light mode" : "Dark mode"}
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
    </div>
  );
}
