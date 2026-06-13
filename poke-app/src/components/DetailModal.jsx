import { useState, useEffect } from 'react';
import TypeBadge from './TypeBadge';
import { fetchMoveDetails } from '../services/pokemonApi';
import { TYPE_COLORS } from '../services/pokemonApi';

const DetailModal = ({ pokemon, species, evolutions, loading, onClose, onPokemonSelect }) => {
  const [isShiny, setIsShiny] = useState(false);
  const [moves, setMoves] = useState([]);
  const [movesLoading, setMovesLoading] = useState(false);

  useEffect(() => {
    if (!pokemon) return;

    setIsShiny(false);
    setMoves([]);

    const loadMoves = async () => {
      setMovesLoading(true);
      try {
        const movesToFetch = pokemon.moves.slice(0, 20);
        const moveDetails = await Promise.all(
          movesToFetch.map((m) => fetchMoveDetails(m.move.url))
        );
        setMoves(moveDetails);
      } catch (err) {
        console.error('Error loading moves:', err);
      } finally {
        setMovesLoading(false);
      }
    };

    loadMoves();
  }, [pokemon]);

  if (!pokemon) return null;

  const imageSrc = isShiny
    ? pokemon.sprites.other?.['official-artwork']?.front_shiny || pokemon.sprites.front_shiny
    : pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;

  const description = species?.flavor_text_entries?.find(
    (e) => e.language.name === 'es' || e.language.name === 'en'
  )?.flavor_text.replace(/\f/g, ' ') || 'No description available.';

  const height = (pokemon.height / 10).toFixed(1);
  const weight = (pokemon.weight / 10).toFixed(1);

  const handleShinyClick = () => setIsShiny((prev) => !prev);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-body">
          <div className="modal-left">
            <div className="modal-screen">
              <div className="modal-header-info">
                <h2>{pokemon.name}</h2>
                <div className="modal-header-right">
                  <span
                    className={`shiny-star-detail ${isShiny ? 'shiny-active' : ''}`}
                    onClick={handleShinyClick}
                  >
                    ★
                  </span>
                  <span>#{pokemon.id}</span>
                </div>
              </div>
              <img src={imageSrc} alt={pokemon.name} className="modal-image" />
            </div>
          </div>

          <div className="modal-right">
            <div className="modal-data">
              <div className="info-box">
                <div className="modal-types">
                  {pokemon.types.map((t) => (
                    <TypeBadge key={t.type.name} type={t.type.name} />
                  ))}
                </div>
              </div>

              <div className="info-box">
                <h3>Description</h3>
                <p>{description}</p>
              </div>

              <div className="info-box">
                <h3>Base Stats</h3>
                <ul className="stats-list">
                  {pokemon.stats.map((s) => (
                    <li key={s.stat.name}>
                      <span>{s.stat.name}</span>
                      <span>{s.base_stat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="info-box">
                <h3>Physical Data</h3>
                <ul className="stats-list">
                  <li>
                    <span>Height</span>
                    <span>{height} m</span>
                  </li>
                  <li>
                    <span>Weight</span>
                    <span>{weight} kg</span>
                  </li>
                </ul>
              </div>

              <div className="info-box">
                <h3>Abilities</h3>
                <div className="abilities-list">
                  {pokemon.abilities.map((a) => (
                    <span key={a.ability.name} className="ability-badge">
                      {a.ability.name.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>

              <div className="info-box">
                <h3>Moves</h3>
                <div className="moves-container">
                  {movesLoading ? (
                    <p className="moves-loading">Loading moves...</p>
                  ) : (
                    <ul className="moves-list">
                      {moves.map((move) => {
                        const bgColor = TYPE_COLORS[move.type.name] || '#777';
                        return (
                          <li key={move.name}>
                            <div className="move-header">
                              <span>{move.name.replace(/-/g, ' ')}</span>
                              <span className="move-type" style={{ backgroundColor: bgColor }}>
                                {move.type.name}
                              </span>
                            </div>
                            <div className="move-stats">
                              <span>PWR: {move.power || '--'}</span>
                              <span>ACC: {move.accuracy || '--'}</span>
                              <span>PP: {move.pp || '--'}</span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {evolutions.length > 1 && (
                <div className="info-box">
                  <h3>Evolutions</h3>
                  <div className="evolutions-grid">
                    {evolutions.map((evo) => (
                      <div
                        key={evo.name}
                        className="evo-box"
                        onClick={() => onPokemonSelect(evo.name)}
                      >
                        <img src={evo.sprite} alt={evo.name} />
                        <span>{evo.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
