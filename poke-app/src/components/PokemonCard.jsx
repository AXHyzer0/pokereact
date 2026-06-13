import { useState } from 'react';
import TypeBadge from './TypeBadge';

const PokemonCard = ({ pokemon, onClick }) => {
  const [isShiny, setIsShiny] = useState(false);

  const imageSrc = isShiny
    ? pokemon.sprites.front_shiny
    : pokemon.sprites.front_default;

  const idFormatted = '#' + pokemon.id.toString().padStart(3, '0');

  const handleShinyClick = (e) => {
    e.stopPropagation();
    setIsShiny((prev) => !prev);
  };

  return (
    <div
      className={`card ${isShiny ? 'shiny-active' : ''}`}
      onClick={() => onClick(pokemon)}
    >
      <div className="lights-container">
        <div className="main-light-wrapper">
          <div className="main-light" />
        </div>
        <div className="small-lights">
          <div className="light red" />
          <div className="light yellow" />
          <div className="light green" />
        </div>
      </div>

      <div className="black-lines">
        <div className="line-top-left" />
        <div className="line-ramp" />
        <div className="line-top-right" />
        <div className="line-hinge-vertical" />
        <div className="line-hinge-h1" />
        <div className="line-hinge-h2" />
      </div>

      <div className="screen-bezel">
        <div className="screen">
          <div className="grid-overlay" />
          <img src={imageSrc} alt={pokemon.name} loading="lazy" />
        </div>
      </div>

      <div className="pokemon-info">
        <div className="pokemon-header">
          <span>{pokemon.name}</span>
          <div className="shiny-controls">
            <div
              className="shiny-star"
              title="View Shiny"
              onClick={handleShinyClick}
            >
              ★
            </div>
            <span>{idFormatted}</span>
          </div>
        </div>
        <div className="pokemon-types">
          {pokemon.types.map((t) => (
            <TypeBadge key={t.type.name} type={t.type.name} />
          ))}
        </div>
      </div>

      <div className="bottom-indent" />
    </div>
  );
};

export default PokemonCard;
