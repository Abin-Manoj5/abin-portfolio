import { useState } from "react";
import { motion } from "framer-motion";
import {
FiMenu,
FiX,
FiDownload,
FiSun,
FiMoon,
} from "react-icons/fi";

import useTheme from "../hooks/useTheme";
import "./Navbar.css";

function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);

const { theme, toggleTheme } = useTheme();

const navLinks = [
{ name: "Home", href: "#home" },
{ name: "About", href: "#about" },
{ name: "Skills", href: "#skills" },
{ name: "Experience", href: "#experience" },
{ name: "Certifications", href: "#certifications" },
{ name: "Projects", href: "#projects" },
{ name: "GitHub", href: "#github" },
{ name: "Contact", href: "#contact" },
];

const closeMenu = () => setMenuOpen(false);

return (
<motion.header
className="navbar"
initial={{ y: -80, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ duration: 0.7 }}
>
<div className="nav-container">
<a href="#home" className="nav-logo" onClick={closeMenu}>
Abin<span>Manoj</span>
</a>

    <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
      {navLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={closeMenu}
        >
          {link.name}
        </a>
      ))}
    </nav>

    <div className="nav-actions">

      {/* Dark / Light Mode Toggle */}
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? <FiSun /> : <FiMoon />}
      </button>

      <a href="/resume.pdf" className="nav-resume" download>
        Resume <FiDownload />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

    </div>
  </div>
</motion.header>

);
}

export default Navbar;