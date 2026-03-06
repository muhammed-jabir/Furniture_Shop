import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/api";
import "./Login.css";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Register.js - Update handleSubmit function
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  // Password validation
  if (form.password !== form.password2) {
    setError("Passwords do not match");
    return;
  }

  try {
    const res = await register(form);
    console.log('Register response:', res.data); // DEBUG
    
    // Store tokens
    localStorage.setItem("access", res.data.tokens.access);
    localStorage.setItem("refresh", res.data.tokens.refresh);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    
    // Navigate to profile or home
    navigate("/login");
    window.location.reload();
  } catch (err) {
    console.error('Register error:', err.response?.data || err);
    if (err.response) {
      if (err.response.data.username) {
        setError("Username already exists");
      } else if (err.response.data.email) {
        setError("Email already exists");
      } else if (err.response.data.password) {
        setError(err.response.data.password.join(" "));
      } else if (err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError(err.response.data.message || "Registration failed");
      }
    } else if (err.request) {
      setError("Cannot connect to server. Check if Django is running.");
    } else {
      setError("An error occurred. Please try again.");
    }
  }
};

  return (
    <div className="login-wrapper">
      <div className="smoke smoke1"></div>
      <div className="smoke smoke2"></div>
      <div className="smoke smoke3"></div>

      <div className="login-card">
        <h2>Create Account</h2>
        <p className="subtitle">Join Furni today</p>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password2"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Create Account</button>
        </form>

        <div className="register-link">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
