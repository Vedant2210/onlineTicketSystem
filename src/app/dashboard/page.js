"use client";
import Navbar from "../../Components/Navbar";
import Link from "next/link";
import { FaTicketAlt, FaUserShield, FaCog, FaChartLine } from "react-icons/fa";

export default function DashboardPage() {
  const options = [
    { name: "View All Tickets", icon: <FaTicketAlt />, link: "/tickets" },
    { name: "Manage Users", icon: <FaUserShield />, link: "/users" },
    { name: "Settings", icon: <FaCog />, link: "/settings" },
    { name: "Analytics", icon: <FaChartLine />, link: "/analytics" },
  ];

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <h2 className="dashboard-title">Admin Dashboard</h2>
        <p className="dashboard-description">
          Here you can manage all tickets, assign them, and monitor analytics.
        </p>

        <div className="dashboard-grid">
          {options.map((opt, index) => (
            <Link href={opt.link} key={index} className="dashboard-card">
              <div className="icon">{opt.icon}</div>
              <h3>{opt.name}</h3>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .dashboard-container {
          padding: 2rem;
          background: linear-gradient(135deg, #2563eb, #1e3a8a);
          min-height: 100vh;
          font-family: Arial, sans-serif;
          text-align: center;
        }
        .dashboard-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: #ffffff; /* White for visibility */
          margin-bottom: 0.5rem;
        }
        .dashboard-description {
          font-size: 1.1rem;
          color: #f1f5f9; /* Light gray */
          max-width: 600px;
          line-height: 1.6;
          margin: 0 auto 2rem;
        }
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }
        .dashboard-card {
          background: white;
          padding: 1.5rem;
          border-radius: 10px;
          box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.05);
          text-decoration: none;
          color: #1e3a8a;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .dashboard-card:hover {
          transform: translateY(-5px);
          box-shadow: 0px 6px 16px rgba(0, 0, 0, 0.1);
        }
        .icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          color: yellow;
        }
        h3 {
          margin-top: 0;
          font-size: 1.2rem;
          color: yellow;
        }
      `}</style>
    </>
  );
}
