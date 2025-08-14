"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in as ${email}`);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login to continue</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
        <p className="register-link">
          Don't have an account?{" "}
          <Link href="/register" className="highlight-link">
            Register
          </Link>
        </p>
      </div>

      <style jsx>{`
        .login-page {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #1e3a8a, #2563eb);
          font-family: "Segoe UI", sans-serif;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          padding: 2.5rem;
          border-radius: 15px;
          box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.25);
          width: 350px;
          text-align: center;
          animation: fadeIn 1.2s ease;
        }

        .login-title {
          font-size: 2rem;
          font-weight: bold;
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        .login-subtitle {
          font-size: 1rem;
          color: #e0f2fe;
          margin-bottom: 1.5rem;
        }

        .login-input {
          width: 100%;
          padding: 0.8rem;
          margin: 0.6rem 0;
          border-radius: 8px;
          border: none;
          outline: none;
          background: rgba(255, 255, 255, 0.9);
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .login-input:focus {
          box-shadow: 0 0 8px rgba(37, 99, 235, 0.6);
        }

        .login-button {
          width: 100%;
          padding: 0.8rem;
          background: linear-gradient(90deg, #ff8c00, #ff5e62);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.3s ease;
        }

        .login-button:hover {
          transform: scale(1.05);
          box-shadow: 0px 6px 20px rgba(255, 94, 98, 0.4);
        }

        .register-link {
          margin-top: 1rem;
          color: #e0f2fe;
        }

        .highlight-link {
          color: #ffcc70;
          font-weight: bold;
          text-decoration: none;
        }

        .highlight-link:hover {
          text-decoration: underline;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
