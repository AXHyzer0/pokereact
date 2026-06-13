import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import TypeBadge from '../components/TypeBadge';
import PaginationControls from '../components/PaginationControls';
import useMoveList from '../hooks/useMoveList';
import { TYPE_COLORS } from '../services/pokemonApi';

const MovesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMove, setSelectedMove] = useState(null);
  const {
    moves,
    loading,
    error,
    currentPage,
    totalPages,
    loadPage,
    searchMove,
    resetToPage,
  } = useMoveList();

  useEffect(() => {
    loadPage(0);
  }, [loadPage]);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      searchMove(searchTerm.trim());
    } else {
      resetToPage(1);
    }
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    if (!value.trim()) {
      resetToPage(1);
    }
  };

  const handleMoveClick = (move) => {
    setSelectedMove(move);
  };

  const handleCloseDetail = () => {
    setSelectedMove(null);
  };

  const getMoveDescription = (move) => {
    const descEs = move.flavor_text_entries?.find((e) => e.language.name === 'es');
    const descEn = move.flavor_text_entries?.find((e) => e.language.name === 'en');
    return descEs ? descEs.flavor_text : descEn ? descEn.flavor_text.replace(/\f/g, ' ') : 'No description.';
  };

  if (error) {
    return (
      <div className="error-screen">
        <div className="error-content">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={() => resetToPage(1)}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="section-controls">
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      <main className="main-content">
        {loading ? (
          <div className="loading-indicator">Loading moves...</div>
        ) : (
          <div className="moves-grid">
            {moves.map((move) => {
              const bgColor = TYPE_COLORS[move.type.name] || '#777';
              return (
                <div
                  key={move.id}
                  className="move-card"
                  onClick={() => handleMoveClick(move)}
                >
                  <h3 className="move-name">{move.name.replace(/-/g, ' ')}</h3>
                  <TypeBadge type={move.type.name} />
                  <div className="move-stats-mini">
                    PWR: {move.power || '--'} | PP: {move.pp || '--'}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!searchTerm && (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={resetToPage}
          />
        )}

        {selectedMove && (
          <div className="move-detail-panel active">
            <button className="detail-close" onClick={handleCloseDetail}>
              ×
            </button>
            <h2>{selectedMove.name.replace(/-/g, ' ').toUpperCase()}</h2>

            <div className="details-grid">
              <p>
                <strong>Type:</strong>
                <TypeBadge type={selectedMove.type.name} />
              </p>
              <p>
                <strong>Class:</strong>
                <span>{selectedMove.damage_class ? selectedMove.damage_class.name.toUpperCase() : '--'}</span>
              </p>
              <p>
                <strong>Power:</strong>
                <span>{selectedMove.power || '--'}</span>
              </p>
              <p>
                <strong>Accuracy:</strong>
                <span>{selectedMove.accuracy ? selectedMove.accuracy + '%' : '--'}</span>
              </p>
              <p>
                <strong>PP:</strong>
                <span>{selectedMove.pp}</span>
              </p>
              <p>
                <strong>Priority:</strong>
                <span>{selectedMove.priority}</span>
              </p>
            </div>

            <div className="details-desc">
              <strong>Description:</strong>
              <br />
              <br />
              {getMoveDescription(selectedMove)}
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default MovesPage;
