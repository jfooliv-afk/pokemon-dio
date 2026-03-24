
import React from "react";
import "./PokemonCard.scss";

function PokemonCard({ name, image, type, stats }) {
  const placeholder = "https://via.placeholder.com/96?text=No+Img";

  return (
    <div className={`pokemon-card ${type}`}>
      <img
        src={image || placeholder}
        alt={name}
        className="pokemon-img"
      />

      <h3 className="pokemon-name">{name}</h3>

      <div className="pokemon-info">
        <div>
          Tipo: <strong className="capitalize">{type}</strong>
        </div>
        <div>HP: {stats?.hp ?? 0}</div>
        <div>Ataque: {stats?.attack ?? 0}</div>
        <div>Defesa: {stats?.defense ?? 0}</div>
      </div>
    </div>
  );
}

export default PokemonCard;
