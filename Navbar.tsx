import { useState } from "react";
import "./index.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">flow</div>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li><a href="#" className="active">Home</a></li>
          <li><a href="#">Users</a></li>
          <li><a href="#">About</a></li>
        </ul>

        {/* Right-side Button */}
        <div className="nav-actions">
          <button className="btn">Login</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <ul className={`nav-mobile ${isOpen ? "open" : ""}`}>
        <li><a href="#">Home</a></li>
        <li><a href="#">Users</a></li>
        <li><a href="#">About</a></li>
        <li><button className="btn">Login</button></li>
      </ul>
    </nav>
  );
}
