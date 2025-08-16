import React, { useState } from "react";
import "../styles/register.css";
import data from "../Data/data.json";

export default function Register({ onStart }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // total questions count taken from data.json length
  const totalQ = Array.isArray(data) ? data.length : 0;

  const submit = (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      alert("Iltimos ism va familiyani to'liq kiriting.");
      return;
    }
    onStart({ firstName: firstName.trim(), lastName: lastName.trim() }, totalQ);
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h1 className="title">Ro‘yxatdan o‘tish</h1>
        <p className="subtitle">
          Ismingiz va familiyangizni kiriting — o‘yin boshlanadi.
        </p>

        <form className="register-form" onSubmit={submit} autoComplete="off">
          <label className="field">
            <span>Ism</span>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Ismingiz"
            />
          </label>

          <label className="field">
            <span>Familiya</span>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Familiyangiz"
            />
          </label>

          <div className="actions">
            <button className="btn primary" type="submit">
              Boshlash
            </button>
            <button
              className="btn ghost"
              type="button"
              onClick={() => {
                // optional: shuffle questions or something later
                alert(`Savollar soni: ${totalQ}`);
              }}
            >
              Savollar soni: {totalQ}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
