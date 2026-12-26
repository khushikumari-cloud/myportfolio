
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Achievements", link: "#achievements" },
    { name: "Contact", link: "#contact" }
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          Khushi<span>.</span>
        </a>

        {/* NAVIGATION LINKS */}
        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={closeMenu}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* CONNECT BUTTON */}
        <a href="#contact" className="connect-button">
          Let's Connect
          <ArrowUpRight size={16} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
