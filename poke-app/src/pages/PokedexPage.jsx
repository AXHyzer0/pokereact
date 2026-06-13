import { useState, useCallback, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import PokemonGrid from '../components/PokemonGrid';
import InfiniteScroll from '../components/InfiniteScroll';
import DetailModal from '../components/DetailModal';
import usePokemonList from '../hooks/usePokemonList';
import usePokemonDetail from '../hooks/usePokemonDetail';
import { fetchPokemonByType, fetchPokemonByGeneration } from '../services/pokemonApi';

const PokedexPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [genFilter, setGenFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [filteredNames, setFilteredNames] = useState(null);
  const [filterLoading, setFilterLoading] = useState(false);

  const { pokemons, loading, error, hasMore, loadMore } = usePokemonList();

  const {
    detail,
    species,
    evolutions,
    loading: detailLoading,
    fetchDetail,
    clearDetail,
  } = usePokemonDetail();

  useEffect(() => {
    if (!genFilter && !typeFilter) {
      setFilteredNames(null);
      return;
    }

    let cancelled = false;

    const applyFilters = async () => {
      setFilterLoading(true);

      try {
        let typeList = [];
        let genList = [];

        if (typeFilter) {
          typeList = await fetchPokemonByType(typeFilter);
        }

        if (genFilter) {
          genList = await fetchPokemonByGeneration(genFilter);
        }

        if (cancelled) return;

        let result;
        if (typeFilter && genFilter) {
          result = typeList.filter((name) => genList.includes(name));
        } else if (typeFilter) {
          result = typeList;
        } else {
          result = genList;
        }

        setFilteredNames(result);
      } catch (err) {
        if (!cancelled) {
          console.error('Error applying filters:', err);
          setFilteredNames([]);
        }
      } finally {
        if (!cancelled) {
          setFilterLoading(false);
        }
      }
    };

    applyFilters();

    return () => {
      cancelled = true;
    };
  }, [genFilter, typeFilter]);

  const filteredPokemons = pokemons.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filteredNames ? filteredNames.includes(p.name) : true;
    return matchesSearch && matchesFilter;
  });

  const handleCardClick = useCallback(
    (pokemon) => {
      setSelectedPokemon(pokemon);
      fetchDetail(pokemon.name);
    },
    [fetchDetail]
  );

  const handleCloseModal = useCallback(() => {
    setSelectedPokemon(null);
    clearDetail();
  }, [clearDetail]);

  const handleEvolutionClick = useCallback(
    async (name) => {
      await fetchDetail(name);
      const evoPokemon = pokemons.find((p) => p.name === name);
      if (evoPokemon) {
        setSelectedPokemon(evoPokemon);
      }
    },
    [fetchDetail, pokemons]
  );

  const generations = [
    { value: '1', label: 'Gen 1 (Kanto)' },
    { value: '2', label: 'Gen 2 (Johto)' },
    { value: '3', label: 'Gen 3 (Hoenn)' },
    { value: '4', label: 'Gen 4 (Sinnoh)' },
    { value: '5', label: 'Gen 5 (Unova)' },
    { value: '6', label: 'Gen 6 (Kalos)' },
    { value: '7', label: 'Gen 7 (Alola)' },
    { value: '8', label: 'Gen 8 (Galar)' },
    { value: '9', label: 'Gen 9 (Paldea)' },
  ];

  const types = [
    'normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting',
    'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost',
    'dragon', 'dark', 'steel', 'fairy',
  ];

  if (error) {
    return (
      <div className="error-screen">
        <div className="error-content">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="pokedex-controls">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        <div className="filters-container">
          <select
            value={genFilter}
            onChange={(e) => setGenFilter(e.target.value)}
            className="filter-select"
          >
            <option value="">All Gens</option>
            {generations.map((gen) => (
              <option key={gen.value} value={gen.value}>
                {gen.label}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="filter-select"
          >
            <option value="">All Types</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <main className="main-content">
        {filterLoading ? (
          <div className="loading-indicator">Filtering...</div>
        ) : (
          <>
            <PokemonGrid
              pokemons={filteredPokemons}
              loading={loading}
              onCardClick={handleCardClick}
            />

            {!filteredNames && (
              <InfiniteScroll onIntersect={loadMore} hasMore={hasMore} loading={loading} />
            )}

            {loading && pokemons.length > 0 && (
              <div className="loading-indicator">Loading more Pokemon...</div>
            )}

            {filteredNames && filteredPokemons.length === 0 && !filterLoading && (
              <div className="no-results">No Pokemon found with these filters</div>
            )}
          </>
        )}
      </main>

      {selectedPokemon && detail && (
        <DetailModal
          pokemon={detail}
          species={species}
          evolutions={evolutions}
          loading={detailLoading}
          onClose={handleCloseModal}
          onPokemonSelect={handleEvolutionClick}
        />
      )}
    </>
  );
};

export default PokedexPage;
