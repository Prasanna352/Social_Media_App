import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  // Form state
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create user object
    const user = {
      username: username,
      email: email,
      password: password,
      role: "USER", // default role
    };

    try {
      const response = await axios.post(
        "http://localhost:9090/api/auth/signup",
        user
      );
      setMessage(response.data); // show success message
      // Clear form
      setUsername("");
      setEmail("");
      setPassword("");
    } catch (error) {
      if (error.response) {
        setMessage("Error: " + error.response.data); // backend error message
      } else {
        setMessage("Signup error: " + error.message);
      }
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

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

        <button type="submit">Sign Up</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Register;
