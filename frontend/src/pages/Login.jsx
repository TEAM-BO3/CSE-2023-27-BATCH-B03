
import { useState } from "react";

function Login({ onLogin }) {
  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    onLogin(role);
  }

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(120deg, #171b3b, #5558dc, #3998ec)",
      fontFamily: "Arial"
    }}>
      <form onSubmit={handleLogin} style={{
        background: "white",
        padding: "40px",
        borderRadius: "18px",
        width: "350px",
        boxShadow: "0 8px 25px #0002"
      }}>
        <h1 style={{ color: "#5558dc", textAlign: "center" }}>BO3</h1>
        <h2 style={{ textAlign: "center", margin: "15px 0" }}>Welcome Back!</h2>
        <p style={{ textAlign: "center", color: "#777", marginBottom: "25px" }}>
          Login to your account
        </p>

        <label>Select Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={fieldStyle}
        >
          <option>Student</option>
          <option>Faculty</option>
        </select>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={fieldStyle}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={fieldStyle}
        />

        <button type="submit" style={{
          width: "100%",
          marginTop: "15px",
          padding: "14px",
          background: "#5558dc",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}>
          Login
        </button>
      </form>
    </div>
  );
}

const fieldStyle = {
  width: "100%",
  padding: "12px",
  margin: "9px 0 18px",
  border: "1px solid #ccc",
  borderRadius: "7px",
  boxSizing: "border-box"
};

export default Login;
