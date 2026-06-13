import { useState, useCallback } from 'react';
import TypeBadge from '../components/TypeBadge';
import useTeam from '../hooks/useTeam';
import { fetchPokemonList } from '../services/pokemonApi';
import { TYPE_COLORS } from '../services/pokemonApi';

const TeamBuilderPage = () => {
  const { team, addPokemon, removePokemon, addMove, getPokemonMoves, clearTeam } = useTeam();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('');
  const [slotIndex, setSlotIndex] = useState(null);
  const [moveIndex, setMoveIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [pokemonOptions, setPokemonOptions] = useState([]);
  const [moveOptions, setMoveOptions] = useState([]);
  const [modalLoading, setModalLoading] = useState(false);
  const [genFilter, setGenFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const openPokemonModal = useCallback(async (index) => {
    setSlotIndex(index);
    setModalMode('pokemon');
    setModalOpen(true);
    setSearchQuery('');
    setGenFilter('');
    setTypeFilter('');
    setModalLoading(true);

    try {
      const data = await fetchPokemonList(100, 0);
      setPokemonOptions(data.results);
    } catch (err) {
      console.error(err);
    } finally {
      setModalLoading(false);
    }
  }, []);

  const openMoveModal = useCallback(async (slotIdx, movIdx) => {
    setSlotIndex(slotIdx);
    setMoveIndex(movIdx);
    setModalMode('move');
    setModalOpen(true);
    setSearchQuery('');
    setModalLoading(true);

    try {
      const pokemonName = team[slotIdx].name;
      const moves = await getPokemonMoves(pokemonName);
      setMoveOptions(moves);
    } catch (err) {
      console.error(err);
    } finally {
      setModalLoading(false);
    }
  }, [team, getPokemonMoves]);

  const handlePokemonSelect = useCallback(async (name) => {
    await addPokemon(slotIndex, name);
    setModalOpen(false);
  }, [slotIndex, addPokemon]);

  const handleMoveSelect = useCallback((moveData) => {
    addMove(slotIndex, moveIndex, {
      name: moveData.name,
      type: moveData.type.name,
      power: moveData.power,
      pp: moveData.pp,
      accuracy: moveData.accuracy,
    });
    setModalOpen(false);
  }, [slotIndex, moveIndex, addMove]);

  const handleClearTeam = () => {
    if (window.confirm('Are you sure you want to clear your team?')) {
      clearTeam();
    }
  };

  const filteredPokemonOptions = pokemonOptions.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const filteredMoveOptions = moveOptions.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase().replace(' ', '-'));
    return matchesSearch;
  });

  const getSpriteUrl = (url) => {
    const id = url.split('/').filter(Boolean).pop();
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  };

  return (
    <main className="team-main">
      <div className="team-header">
        <h1>MY POKEMON TEAM</h1>
        <button className="retro-btn" onClick={handleClearTeam}>
          Clear Team
        </button>
      </div>

      <div className="team-grid">
        {team.map((slot, i) => (
          <div key={i} className="slot-card">
            {!slot ? (
              <div className="slot-empty" onClick={() => openPokemonModal(i)}>
                <span>+</span>
              </div>
            ) : (
              <div className="slot-filled">
                <button className="remove-poke" onClick={() => removePokemon(i)}>
                  X
                </button>
                <div className="poke-info" onClick={() => openPokemonModal(i)}>
                  <img src={slot.sprite} alt={slot.name} />
                  <h3>{slot.name}</h3>
                </div>
                <div className="moves-grid">
                  {slot.moves.map((move, j) => (
                    <div
                      key={j}
                      className="move-slot"
                      onClick={() => openMoveModal(i, j)}
                    >
                      {move ? move.name.replace(/-/g, ' ') : `Move ${j + 1}`}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="modal active" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-modal" onClick={() => setModalOpen(false)}>
              &times;
            </span>
            <h2>{modalMode === 'pokemon' ? 'Select Pokemon' : 'Select Move'}</h2>

            <div className="modal-search">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
              />
            </div>

            {modalMode === 'pokemon' && (
              <div className="modal-filters">
                <select
                  value={genFilter}
                  onChange={(e) => setGenFilter(e.target.value)}
                >
                  <option value="">All Gens</option>
                  <option value="1">Gen 1</option>
                  <option value="2">Gen 2</option>
                  <option value="3">Gen 3</option>
                  <option value="4">Gen 4</option>
                  <option value="5">Gen 5</option>
                  <option value="6">Gen 6</option>
                  <option value="7">Gen 7</option>
                  <option value="8">Gen 8</option>
                  <option value="9">Gen 9</option>
                </select>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                >
                  <option value="">All Types</option>
                  {Object.keys(TYPE_COLORS).map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="modal-options">
              {modalLoading ? (
                <p className="modal-loading">Loading...</p>
              ) : modalMode === 'pokemon' ? (
                filteredPokemonOptions.map((p) => (
                  <div
                    key={p.name}
                    className="list-item"
                    onClick={() => handlePokemonSelect(p.name)}
                  >
                    <img src={getSpriteUrl(p.url)} alt={p.name} />
                    <span>{p.name}</span>
                  </div>
                ))
              ) : (
                filteredMoveOptions.map((m, idx) => {
                  const bgColor = TYPE_COLORS[m.type.name] || '#777';
                  return (
                    <div
                      key={idx}
                      className="move-list-item"
                      onClick={() => handleMoveSelect(m)}
                    >
                      <div className="move-item-header">
                        <span>{m.name.replace(/-/g, ' ')}</span>
                        <span
                          className="move-item-type"
                          style={{ backgroundColor: bgColor }}
                        >
                          {m.type.name}
                        </span>
                      </div>
                      <div className="move-item-stats">
                        <span>PWR: {m.power || '--'}</span>
                        <span>ACC: {m.accuracy || '--'}</span>
                        <span>PP: {m.pp || '--'}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default TeamBuilderPage;
