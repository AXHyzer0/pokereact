import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import TypeBadge from '../components/TypeBadge';
import PaginationControls from '../components/PaginationControls';
import useItemList from '../hooks/useItemList';

const ItemsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const {
    items,
    loading,
    error,
    currentPage,
    totalPages,
    loadPage,
    searchItem,
    resetToPage,
  } = useItemList();

  useEffect(() => {
    loadPage(0);
  }, [loadPage]);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      searchItem(searchTerm.trim());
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

  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const handleCloseDetail = () => {
    setSelectedItem(null);
  };

  const getItemDescription = (item) => {
    const descEs = item.flavor_text_entries?.find((e) => e.language.name === 'es');
    const descEn = item.flavor_text_entries?.find((e) => e.language.name === 'en');
    return descEs ? descEs.text : descEn ? descEn.text.replace(/\f/g, ' ') : 'No description.';
  };

  const getItemEffect = (item) => {
    const effectEs = item.effect_entries?.find((e) => e.language.name === 'es');
    const effectEn = item.effect_entries?.find((e) => e.language.name === 'en');
    return effectEs ? effectEs.short_effect : effectEn ? effectEn.short_effect : '--';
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
          <div className="loading-indicator">Loading items...</div>
        ) : (
          <div className="items-grid">
            {items.map((item) => (
              <div
                key={item.id}
                className="item-card"
                onClick={() => handleItemClick(item)}
              >
                {item.sprites?.default ? (
                  <img src={item.sprites.default} alt={item.name} className="item-sprite" />
                ) : (
                  <div className="no-sprite">?</div>
                )}
                <h3 className="item-name">{item.name.replace(/-/g, ' ')}</h3>
                <div className="item-category-badge">
                  {item.category?.name?.replace(/-/g, ' ') || '--'}
                </div>
                <div className="item-cost-mini">Cost: {item.cost ?? '--'} ₽</div>
              </div>
            ))}
          </div>
        )}

        {!searchTerm && (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={resetToPage}
          />
        )}

        {selectedItem && (
          <div className="item-detail-panel active">
            <button className="detail-close" onClick={handleCloseDetail}>
              ×
            </button>
            <h2>{selectedItem.name.replace(/-/g, ' ').toUpperCase()}</h2>

            {selectedItem.sprites?.default && (
              <img
                src={selectedItem.sprites.default}
                alt={selectedItem.name}
                className="detail-sprite"
              />
            )}

            <div className="details-grid">
              <p>
                <strong>Category:</strong>
                <span>{selectedItem.category?.name?.replace(/-/g, ' ') || '--'}</span>
              </p>
              <p>
                <strong>Cost:</strong>
                <span>{selectedItem.cost ?? '--'} ₽</span>
              </p>
              <p>
                <strong>Effect:</strong>
                <span>{getItemEffect(selectedItem)}</span>
              </p>
            </div>

            <div className="details-desc">
              <strong>Description:</strong>
              <br />
              <br />
              {getItemDescription(selectedItem)}
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default ItemsPage;
