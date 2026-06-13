import { useState, useEffect, useRef, useCallback } from 'react';
import { fetchPokemonList, fetchPokemonDetails } from '../services/pokemonApi';

const LIMIT = 20;

const usePokemonList = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const initialized = useRef(false);

  const loadMore = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const currentOffset = offset;
      const data = await fetchPokemonList(LIMIT, currentOffset);

      if (data.results.length === 0) {
        setHasMore(false);
        setLoading(false);
        return;
      }

      const details = await Promise.all(
        data.results.map((p) => fetchPokemonDetails(p.url))
      );

      setPokemons((prev) => {
        const existingIds = new Set(prev.map((p) => p.id));
        const newOnes = details.filter((p) => !existingIds.has(p.id));
        return [...prev, ...newOnes];
      });

      setOffset(currentOffset + LIMIT);
      setHasMore(data.results.length === LIMIT);
    } catch (err) {
      setError(err.message || 'Failed to load Pokemon');
    } finally {
      setLoading(false);
    }
  }, [offset]);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    loadMore();
  }, []);

  return { pokemons, loading, error, hasMore, loadMore };
};

export default usePokemonList;
