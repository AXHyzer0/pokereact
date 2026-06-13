import { useState, useCallback, useEffect } from 'react';
import { fetchPokemonByName, fetchMoveDetails } from '../services/pokemonApi';

const STORAGE_KEY = 'pokeTeam';
const TEAM_SIZE = 6;
const MOVES_PER_POKEMON = 4;

const useTeam = () => {
  const [team, setTeam] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === TEAM_SIZE) {
          return parsed;
        }
      }
    } catch {}
    return Array(TEAM_SIZE).fill(null);
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(team));
  }, [team]);

  const addPokemon = useCallback(async (slotIndex, pokemonName) => {
    try {
      const data = await fetchPokemonByName(pokemonName);
      const sprite =
        data.sprites.other?.['official-artwork']?.front_default ||
        data.sprites.front_default;

      setTeam((prev) => {
        const newTeam = [...prev];
        newTeam[slotIndex] = {
          name: pokemonName,
          sprite,
          moves: Array(MOVES_PER_POKEMON).fill(null),
        };
        return newTeam;
      });
    } catch (err) {
      console.error('Error adding pokemon:', err);
    }
  }, []);

  const removePokemon = useCallback((slotIndex) => {
    setTeam((prev) => {
      const newTeam = [...prev];
      newTeam[slotIndex] = null;
      return newTeam;
    });
  }, []);

  const addMove = useCallback((slotIndex, moveIndex, moveData) => {
    setTeam((prev) => {
      const newTeam = [...prev];
      if (newTeam[slotIndex]) {
        const newMoves = [...newTeam[slotIndex].moves];
        newMoves[moveIndex] = moveData;
        newTeam[slotIndex] = { ...newTeam[slotIndex], moves: newMoves };
      }
      return newTeam;
    });
  }, []);

  const getPokemonMoves = useCallback(async (pokemonName) => {
    try {
      const data = await fetchPokemonByName(pokemonName);
      const movesToFetch = data.moves.slice(0, 80);
      const moveDetails = await Promise.all(
        movesToFetch.map((m) => fetchMoveDetails(m.move.url))
      );
      return moveDetails;
    } catch (err) {
      console.error('Error fetching moves:', err);
      return [];
    }
  }, []);

  const clearTeam = useCallback(() => {
    setTeam(Array(TEAM_SIZE).fill(null));
  }, []);

  return {
    team,
    addPokemon,
    removePokemon,
    addMove,
    getPokemonMoves,
    clearTeam,
  };
};

export default useTeam;
