import React from "react";
import "../styles/common.css";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function Header() {
  return (
    <header>
      <nav className="navbar" aria-label="Primary">
        <div className="container">
          <a href="#home" className="navbar-brand" aria-label="Pavan Kumar N — home">
            <span className="brand-mark" aria-hidden="true">
              PK
            </span>
            <span className="brand-name">
              Pavan Kumar <span className="brand-accent">N</span>
            </span>
          </a>
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="nav-link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;
