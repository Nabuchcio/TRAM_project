import React from "react";
import "./FeesSection.css";
import FeeCard from "./FeeCard";

const fees = [
  {
    id: 1,
    title: "Średnia firma",
    desc: "Twoja firma codziennie korzysta z energochłonnych maszyn. Koparki, spawarki czy biurowe oświetlenie generują rachunki za prąd oraz dodatkowe koszty związane z mocą bierną. Dzięki kompensacji zmniejszysz opłaty za energię, inwestując środki tam, gdzie naprawdę ich potrzebujesz – w rozwój firmy!",
    savings: 580,
  },
  {
    id: 2,
    title: "Rodzinny dom",
    desc: "Twój dom to miejsce pełne życia, ale także licznych urządzeń elektrycznych. Lodówka, pralka, pompa ciepła czy ładowanie auta – to wszystko generuje dodatkowe koszty energii. Dzięki kompensacji mocy biernej obniżysz swoje rachunki, żyjąc bardziej ekologicznie i oszczędzając pieniądze na rodzinne przyjemności!",
    savings: 195,
  },
  {
    id: 3,
    title: "Twoje mieszkanie",
    desc: "Twoje mieszkanie to przestrzeń pełna technologii, elektroniki i... roślin? Komputery, ekspres do kawy, klimatyzacja czy lampy LED – to wszystko podnosi Twoje rachunki za prąd. Kompensując moc bierną, obniżysz opłaty i jeszcze bardziej zadbasz o planetę, zgodnie ze swoim minimalistycznym stylem życia.",
    savings: 82,
  },
];

const FeesSection = () => (
  <section id="fees" className="fees-section">
    <div className="container">
      <h2 className="fees-title">Ile możesz oszczędzić kompensując?</h2>
      <div className="fees-cards">
        {fees.map((fee) => (
          <FeeCard
            key={fee.id}
            id={fee.id}
            title={fee.title}
            desc={fee.desc}
            savings={fee.savings}
          />
        ))}
      </div>
    </div>
  </section>
);

export default FeesSection;
