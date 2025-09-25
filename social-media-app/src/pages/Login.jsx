import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const loginRequest = {
      email: email,
      password: password,
    };

    try {
      const response = await axios.post(
        "http://localhost:9090/api/auth/login",
        loginRequest
      );

      // Save token in localStorage (or sessionStorage)
      localStorage.setItem("token", response.data);

      setMessage("Login successful!");
      setEmail("");
      setPassword("");
    } catch (error) {
      if (error.response) {
        setMessage("Error: " + error.response.data);
      } else {
        setMessage("Login error: " + error.message);
      }
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;
