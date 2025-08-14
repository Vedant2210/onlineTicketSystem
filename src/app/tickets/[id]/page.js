"use client";
import { useParams } from "next/navigation";
import Navbar from "../../../Components/Navbar";

export default function TicketDetails() {
  const params = useParams();
  const { id } = params;

  return (
    <>
      <Navbar />
      <div className="details-container">
        <div className="ticket-card">
          <h2 className="ticket-title">🎫 Ticket #{id} Details</h2>
          <p className="ticket-description">
            Here you can find all the details related to this ticket, including
            its status, assigned personnel, and resolution history.
          </p>

          <div className="ticket-info">
            <p><strong>Status:</strong> Open</p>
            <p><strong>Assigned To:</strong> John Doe</p>
            <p><strong>Created On:</strong> 14 Aug 2025</p>
          </div>

          <button className="back-btn">⬅ Back to Tickets</button>
        </div>
      </div>

      <style jsx>{`
        .details-container {
          background: linear-gradient(135deg, #f0f4f8, #e6eef6);
          min-height: 100vh;
          padding: 2rem;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          font-family: "Segoe UI", sans-serif;
        }
        .ticket-card {
          background: #fff;
          padding: 2rem;
          border-radius: 15px;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          animation: fadeIn 0.4s ease-in-out;
        }
        .ticket-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #1a237e;
          margin-bottom: 1rem;
        }
        .ticket-description {
          font-size: 1rem;
          color: #424242;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        .ticket-info {
          background: #f9f9f9;
          padding: 1rem;
          border-radius: 10px;
          margin-bottom: 1.5rem;
          border-left: 4px solid #3f51b5;
        }
        .ticket-info p {
          margin: 0.5rem 0;
          font-size: 0.95rem;
          color: #333;
        }
        .back-btn {
          padding: 0.7rem 1.5rem;
          background: #3f51b5;
          color: #fff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .back-btn:hover {
          background: #303f9f;
          transform: translateY(-2px);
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
    </>
  );
}
