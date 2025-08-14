"use client";
import Navbar from "../../Components/Navbar";
import Link from "next/link";

export default function TicketsPage() {
  const tickets = [
    { id: 1, title: "Server Issue", status: "Open" },
    { id: 2, title: "Login Bug", status: "Resolved" }
  ];

  return (
    <>
      <Navbar />
      <div className="tickets-container">
        <h2 className="page-title">All Tickets</h2>
        <div className="tickets-grid">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="ticket-card">
              <h3 className="ticket-title">{ticket.title}</h3>
              <span className={`ticket-badge ${ticket.status.toLowerCase()}`}>
                {ticket.status}
              </span>
              <Link href={`/tickets/${ticket.id}`} className="view-link">
                View Details →
              </Link>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .tickets-container {
          padding: 2rem;
          background: linear-gradient(135deg, #f9f9f9, #e6e6e6);
          min-height: 100vh;
          font-family: "Segoe UI", sans-serif;
          color: #000;
        }
        .page-title {
          font-size: 2.2rem;
          font-weight: 700;
          margin-bottom: 1.8rem;
          border-left: 6px solid #000;
          padding-left: 10px;
        }
        .tickets-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .ticket-card {
          background: #fff;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .ticket-card:hover {
          transform: translateY(-5px);
          background: linear-gradient(135deg, #ffffff, #f1f1f1);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
        }
        .ticket-title {
          font-size: 1.4rem;
          font-weight: 600;
        }
        .ticket-badge {
          display: inline-block;
          padding: 0.3rem 0.7rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        /* Status Colors */
        .ticket-badge.open {
          background-color: #ffebee;
          color: #d32f2f;
        }
        .ticket-badge.resolved {
          background-color: #e8f5e9;
          color: #388e3c;
        }
        .view-link {
          margin-top: auto;
          color: #000;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .view-link:hover {
          color: #0070f3;
          text-decoration: underline;
        }
      `}</style>
    </>
  );
}
