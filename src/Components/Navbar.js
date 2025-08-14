import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#222", color: "#fff" }}>
      <Link href="/" style={{ marginRight: "1rem", color: "#fff" }}>Home</Link>
      <Link href="/tickets" style={{ marginRight: "1rem", color: "#fff" }}>Tickets</Link>
      <Link href="/dashboard" style={{ marginRight: "1rem", color: "#fff" }}>Dashboard</Link>
      <Link href="/login" style={{ color: "#fff" }}>Logout</Link>
    </nav>
  );
}
