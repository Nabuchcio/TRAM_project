import React from "react";
import "./FeeCard.css";
import { Search } from "lucide-react";
import invoice1 from "../assets/invoice-placeholder-1.jpg";
import invoice2 from "../assets/invoice-placeholder-2.jpg";
import invoice3 from "../assets/invoice-placeholder-3.jpg";

const imageMap = {
  1: invoice1,
  2: invoice2,
  3: invoice3,
};

const FeeCard = ({ id, title, desc, savings }) => {
  const image = imageMap[id] || invoice1;
  return (
    <div className="fee-card">
      <h3 className="fee-title">{title}</h3>
      <div className="fee-image-wrapper">
        <img src={image} alt={title} className="fee-image" />
        <Search className="fee-search-icon" size={48} />
        <div className="fee-overlay">
          <p className="fee-overlay-text">
            Średnia oszczędność <strong>{savings} zł</strong> miesięcznie
          </p>
        </div>
      </div>
      <div className="fee-desc-wrapper">
        <p className="fee-desc">{desc}</p>
        <div className="fee-action-button-wrapper">
          <button className="fee-action-button">Zacznij oszczędzać!</button>
        </div>
      </div>
    </div>
  );
};

export default FeeCard;
