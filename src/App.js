import React from "react";
import Navbar from "./components/Navbar"; // Upewnij się, że ścieżka jest poprawna
import Header from "./components/Header";
import InfoSection from "./components/InfoSection";
import FeesSection from "./components/FeesSection";
import StepsSection from "./components/StepsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

import "./app.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Header />
      <InfoSection />
      <FeesSection />
      <StepsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
