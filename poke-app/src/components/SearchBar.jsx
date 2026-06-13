const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-container">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by name..."
      />
    </div>
  );
};

export default SearchBar;
