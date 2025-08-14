import Link from "next/link";

export default function TicketCard({ ticket }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "0.5rem 0" }}>
      <h3>{ticket.title}</h3>
      <p>Status: {ticket.status}</p>
      <Link href={`/tickets/${ticket.id}`}>View Details</Link>
    </div>
  );
}
