import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/api";
import "./Login.css";
import {useAuth} from "../contexts/AuthContext";

function Login() {
  const navigate = useNavigate();
  const {login}=useAuth();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Login.js - Update the handleSubmit function
  const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");

      try {
        await login(form);     // ✅ Context handles tokens & user
        navigate("/profile");
      } catch (err) {
        console.error(err);
        setError("Invalid username or password");
      }
    };

  return (
    <div className="login-wrapper">
      <div className="smoke smoke1"></div>
      <div className="smoke smoke2"></div>
      <div className="smoke smoke3"></div>

      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your Furni account</p>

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
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <div className="login-options">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button type="submit">Login</button>
        </form>

        <div className="register-link">
          Don’t have an account?{" "}
          <Link to="/register">Create one</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
