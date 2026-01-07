import React from "react";
import "./Header.css";
import backgroundImage from "../assets/bulb.jpg"; // Upewnij się, że ścieżka jest poprawna

const Header = () => {
  return (
    <header className="header-section">
      <div className="header-bg">
        <img src={backgroundImage} alt="Tło żarówki" />
      </div>
      <div className="header-overlay">
        <div className="container header-content">
          <div className="header-text">
            <div className="header-title-wrapper">
              <h1 className="header-title">O mocy biernej</h1>
            </div>
            <h2 className="header-subtitle">i jej kompensacji</h2>
            <p className="header-tagline">
              Kompensacja poprawia efektywność energetyczną. Na tej stronie
              dowiesz się w prosty i szybki sposób co to jest moc bierna, jak ją
              kompensować i dlaczego warto to robić.
            </p>
          </div>
        </div>
        <div className="scroll-indicator">
          <p className="scroll-caption">
            Dlaczego warto kompensować moc bierną?
          </p>
          <span className="scroll-arrow">↓</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
