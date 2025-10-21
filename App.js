import React, { useState } from "react";
import Login from "../components/Login";
import Register from "../components/Register";
import Home from "../components/Home";
import "../styles/global.css";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(localStorage.getItem("loggedInUser") || "");

  const handleLogin = (username) => {
    setUser(username);
    localStorage.setItem("loggedInUser", username);
    setPage("home");
  };

  const handleLogout = () => {
    setUser("");
    localStorage.removeItem("loggedInUser");
    setPage("login");
  };

  return (
    <>
      {page === "login" && (
        <Login onLogin={handleLogin} goToRegister={() => setPage("register")} />
      )}
      {page === "register" && <Register goToLogin={() => setPage("login")} />}
      {page === "home" && <Home user={user} onLogout={handleLogout} />}
    </>
  );
}

export default App;
