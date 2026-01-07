import React, { useState } from "react";
import "./InfoSection.css";

const InfoSection = () => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => setExpanded((prev) => !prev);

  const fullText = `Aby zrozumieć moc bierną, warto wyjaśnić, że w obwodach elektrycznych niektóre elementy (takie jak cewki i kondensatory) mogą magazynować energię elektryczną na krótki czas. Gdy prąd elektryczny przepływa przez takie elementy, mogą one przechowywać tę energię na krótko i potem ją z powrotem oddać do obwodu. Jest to energia, która "pulsuje" w obwodzie, ale nie jest używana do wykonania konkretnej pracy użytkowej.

Moc bierna jest związana z tymi "pulsującymi" energiami. Jeśli obwód zawiera elementy, które magazynują i oddają energię (jak kondensatory i cewki), to wtedy w obwodzie występuje moc bierna. Jest to ważne dla stabilności i efektywności pracy systemów elektrycznych.

W wielu przypadkach, kiedy mówimy o mocy w obwodzie elektrycznym, mówimy o "mocy pozornej" (S), która jest sumą mocy czynnej (P) i mocy biernej (Q). Moc pozorna jest mierzona w volt-amperach (VA) i jest to całkowita moc, jaką pobiera obwód od źródła, uwzględniając zarówno pracę użyteczną (moc czynną) jak i "pulsującą" energię (moc bierną).`;

  // Snippet to wyświetlenia – pierwszy akapit
  const snippet =
    'Aby zrozumieć moc bierną, warto wyjaśnić, że w obwodach elektrycznych niektóre elementy (takie jak cewki i kondensatory) mogą magazynować energię elektryczną na krótki czas. Gdy prąd elektryczny przepływa przez takie elementy, mogą one przechowywać tę energię na krótko i potem ją z powrotem oddać do obwodu. Jest to energia, która "pulsuje" w obwodzie, ale nie jest używana do wykonania konkretnej pracy użytkowej.';

  return (
    <section className="info-section">
      <div className="container info-container">
        <h2 className="info-title">Warto kompensować moc bierną</h2>
        <div className={`info-text-wrapper ${expanded ? "expanded" : ""}`}>
          <p className="info-text">{expanded ? fullText : snippet}</p>
        </div>
        <div className="toggle-button-wrapper">
          <button onClick={handleToggle} className="toggle-button">
            {expanded ? "Schowaj ↑" : "Czytaj więcej! ↓"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
