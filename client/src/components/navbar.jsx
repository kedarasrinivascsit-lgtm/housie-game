
import { Link } from "react-router-dom";
import { Ticket, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/authcontext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();
  const profileName = user?.username || "Player";
  const initials = profileName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon"><Ticket /></span>
        <span>HOUSIE<span className="gold">.</span></span>
      </Link>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/#how-to-play" onClick={() => setMenuOpen(false)}>How to Play</Link>
        {user ? (
          <>
            <Link to="/join" onClick={() => setMenuOpen(false)}>Join a room</Link>
            <Link
              to="/dashboard"
              className="nav-profile"
              onClick={() => setMenuOpen(false)}
              aria-label={`Player profile: ${profileName}`}
            >
              <span className="nav-avatar" aria-hidden="true">{initials}</span>
              <span>{profileName}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
            <Link
              to="/register"
              className="nav-register"
              onClick={() => setMenuOpen(false)}
            >
              Get started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
