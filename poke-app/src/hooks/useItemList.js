import { useState, useCallback } from 'react';
import { fetchItemList, fetchItemDetails, fetchItemByName } from '../services/pokemonApi';

const LIMIT = 20;

const useItemList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const loadPage = useCallback(async (newOffset = 0) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchItemList(LIMIT, newOffset);
      setTotalCount(data.count);

      const details = await Promise.all(
        data.results.map((item) => fetchItemDetails(item.url))
      );

      setItems(details);
      setOffset(newOffset);
    } catch (err) {
      setError(err.message || 'Failed to load items');
    } finally {
      setLoading(false);
    }
  }, []);

  const searchItem = useCallback(async (name) => {
    setLoading(true);
    setError(null);

    try {
      const item = await fetchItemByName(name);
      setItems([item]);
    } catch (err) {
      setError('Item not found');
      setItems([]);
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
    items,
    loading,
    error,
    currentPage,
    totalPages,
    totalCount,
    loadPage,
    searchItem,
    resetToPage,
  };
};

export default useItemList;
