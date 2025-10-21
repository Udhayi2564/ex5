import React from "react";
import "../styles/form.css";

function Home({ user, onLogout }) {
  return (
    <div className="form-box">
      <h2>Welcome, {user}! 🎉</h2>
      <p>You have successfully logged in.</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Home;
