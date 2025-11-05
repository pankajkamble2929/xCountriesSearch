import React from "react";
import "./CountryCard.css";

function CountryCard({ name, flag }) {
  return (
    <div className="countryCard">
      <img src={flag} alt={name} className="flagImage" />
      <p className="countryName">{name}</p>
    </div>
  );
}

export default CountryCard;
