"use client";

export default function Home() {
  return (
    <>
      <main className="home-container">
        <h1 className="home-title">Online Ticketing System</h1>
        <p className="home-subtitle">Welcome to the support portal</p>

        <a href="/dashboard" className="home-button">
          Go to Dashboard
        </a>
      </main>

      <style jsx>{`
        .home-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #2563eb, #1e3a8a);
          text-align: center;
          padding: 2rem;
          font-family: Arial, sans-serif;
          animation: fadeIn 1.5s ease-in-out;
        }

        .home-title {
          font-size: 3rem;
          font-weight: bold;
          color: #ffffff;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
          animation: slideDown 1.2s ease forwards;
        }

        .home-subtitle {
          font-size: 1.3rem;
          color: #e0f2fe;
          margin-bottom: 2rem;
          animation: fadeIn 2s ease forwards;
        }

        .home-button {
          padding: 14px 28px;
          background: linear-gradient(90deg, #ff8c00, #ff5e62);
          color: white;
          border-radius: 30px;
          text-decoration: none;
          font-size: 1.1rem;
          font-weight: bold;
          box-shadow: 0px 6px 20px rgba(255, 94, 98, 0.4);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          animation: bounceIn 1.5s ease forwards;
        }

        .home-button:hover {
          transform: scale(1.08);
          box-shadow: 0px 8px 25px rgba(255, 94, 98, 0.6);
        }

        /* Animations */
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            transform: translateY(-50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes bounceIn {
          0% {
            transform: scale(0.8);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
            opacity: 1;
          }
          70% {
            transform: scale(0.95);
          }
          100% {
            transform: scale(1);
          }
        }
      `}</style>
    </>
  );
}
