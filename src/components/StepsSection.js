import React from "react";
import "./StepsSection.css";

const steps = [
  "Umówienie konsultacji",
  "Analiza danych i potrzeb",
  "Przygotowanie rozwiązania",
  "Instalacja i konfiguracja",
  "Monitorowanie i wsparcie",
];

const StepsSection = () => (
  <section className="steps-section">
    <div className="container steps-container">
      <h2 className="steps-title">
        Oszczędność w <span className="underline">5 krokach</span>
      </h2>
      <div className="steps-list">
        {steps.map((step, idx) => (
          <div key={idx} className="step-item">
            <span className="step-number">{idx + 1}</span>
            <p className="step-text">{step}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StepsSection;
