import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">TRAM</div>
      <ul className="navbar-links">
        <li>
          <a href="#header">Home</a>
        </li>
        <li>
          <a href="#info">Info</a>
        </li>
        <li>
          <a href="#fees">Opłaty</a>
        </li>
        <li>
          <a href="#steps">Kroki</a>
        </li>
        <li>
          <a href="#contact">Kontakt</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
