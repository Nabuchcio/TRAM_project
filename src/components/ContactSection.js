import React, { useState } from "react";
import "./ContactSection.css";
import { Plus } from "lucide-react";
import socketsImage from "../assets/contact-sockets.jpg";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Tutaj wyślij dane na serwer
    console.log("Form data:", formData);
    alert("Dziękujemy za wiadomość!");
    setFormData({ name: "", phone: "", email: "" });
  };

  return (
    <section className="contact-section">
      <div className="contact-split">
        {/* Lewa strona z obrazem */}
        <div className="contact-image">
          <img src={socketsImage} alt="Gniazdka" />
        </div>

        {/* Prawa strona z formularzem */}
        <div className="contact-form-wrapper">
          <h2 className="contact-title">Skontaktuj się z nami</h2>
          <p className="contact-subtitle">
            A my <strong>za darmo</strong> wyliczymy Twoje oszczędności,
            <br />
            polecimy produkt i przedstawimy ofertę.
          </p>
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              name="name"
              placeholder="Imię"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <div className="phone-wrapper">
              <span className="phone-prefix">+48</span>
              <input
                type="tel"
                name="phone"
                placeholder="Telefon"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <p className="contact-note">
              Dołączenie zdjęcia lub skanu rachunku przyspiesza proces
              weryfikacji
            </p>
            <div className="invoice-upload">
              <Plus size={48} />
              <span>Zdjęcie rachunku</span>
            </div>
            <div className="fee-action-button-wrapper">
              <button type="submit" className="fee-action-button">
                Wyślij! →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
