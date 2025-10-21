import React, { useState } from "react";
import "../styles/form.css";

function Register({ goToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setMsg("");

    if (password !== confirm) {
      setMsg("❌ Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.username === username)) {
      setMsg("⚠️ Username already exists!");
      return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    setMsg("✅ Registration successful! You can log in now.");
    setUsername("");
    setPassword("");
    setConfirm("");
  };

  return (
    <div className="form-box">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Create Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />
        <button type="submit">Register</button>
        <p>
          Already have an account?{" "}
          <span className="link" onClick={goToLogin}>
            Login here
          </span>
        </p>
        {msg && <p className="info">{msg}</p>}
      </form>
    </div>
  );
}

export default Register;
