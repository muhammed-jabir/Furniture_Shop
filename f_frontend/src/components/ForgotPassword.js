import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";
import "./Login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend integration later
    setSuccess("Password reset link sent to your email");
  };

  return (
    <div className="login-wrapper">
      <div className="smoke smoke1"></div>
      <div className="smoke smoke2"></div>
      <div className="smoke smoke3"></div>

      <div className="login-card">
        <h2>Forgot Password</h2>
        <p className="subtitle">
          Enter your email to reset password
        </p>

        {success && <div className="success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Send Reset Link</button>
        </form>

        <div className="register-link">
          Remembered your password? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
