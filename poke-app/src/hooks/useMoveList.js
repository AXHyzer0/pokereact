import { useState, useCallback } from 'react';
import { fetchMoveList, fetchMoveDetails, fetchMoveByName } from '../services/pokemonApi';

const LIMIT = 20;

const useMoveList = () => {
  const [moves, setMoves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const loadPage = useCallback(async (newOffset = 0) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchMoveList(LIMIT, newOffset);
      setTotalCount(data.count);

      const details = await Promise.all(
        data.results.map((move) => fetchMoveDetails(move.url))
      );

      setMoves(details);
      setOffset(newOffset);
    } catch (err) {
      setError(err.message || 'Failed to load moves');
    } finally {
      setLoading(false);
    }
  }, []);

  const searchMove = useCallback(async (name) => {
    setLoading(true);
    setError(null);

    try {
      const move = await fetchMoveByName(name);
      setMoves([move]);
    } catch (err) {
      setError('Move not found');
      setMoves([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const resetToPage = useCallback((page) => {
    const newOffset = (page - 1) * LIMIT;
    loadPage(newOffset);
  }, [loadPage]);

  const currentPage = Math.floor(offset / LIMIT) + 1;
  const totalPages = Math.ceil(totalCount / LIMIT);

  return {
    moves,
    loading,
    error,
    currentPage,
    totalPages,
    totalCount,
    loadPage,
    searchMove,
    resetToPage,
  };
};

export default useMoveList;
