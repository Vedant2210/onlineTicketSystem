"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    alert(`Registered: ${name} - ${email}`);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Your Account</h2>
        <form onSubmit={handleRegister} className="auth-form">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="auth-input"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="auth-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="auth-input"
          />
          <button type="submit" className="auth-btn">
            Register
          </button>
        </form>
        <p className="auth-text">
          Already have an account?{" "}
          <Link href="/login" className="auth-link">
            Login
          </Link>
        </p>
      </div>

      <style jsx>{`
        .auth-container {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #4f46e5, #3b82f6);
          font-family: Arial, sans-serif;
        }

        .auth-card {
          background: rgba(255, 255, 255, 0.95);
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          max-width: 400px;
          width: 100%;
          text-align: center;
          backdrop-filter: blur(10px);
          animation: fadeIn 0.8s ease-in-out;
        }

        .auth-title {
          font-size: 1.8rem;
          font-weight: bold;
          color: #1e3a8a;
          margin-bottom: 1.5rem;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .auth-input {
          padding: 0.8rem;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .auth-input:focus {
          outline: none;
          border-color: #4f46e5;
          box-shadow: 0 0 5px rgba(79, 70, 229, 0.4);
        }

        .auth-btn {
          padding: 0.8rem;
          background: linear-gradient(135deg, #4f46e5, #3b82f6);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.3s ease;
        }

        .auth-btn:hover {
          transform: translateY(-2px);
          background: linear-gradient(135deg, #3b82f6, #2563eb);
        }

        .auth-text {
          margin-top: 1rem;
          color: #475569;
          font-size: 0.9rem;
        }

        .auth-link {
          color: #4f46e5;
          font-weight: bold;
          text-decoration: none;
        }

        .auth-link:hover {
          text-decoration: underline;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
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
