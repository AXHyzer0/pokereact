import { useState, useCallback } from 'react';
import { fetchPokemonByName, fetchPokemonSpecies, fetchEvolutionChain } from '../services/pokemonApi';

const usePokemonDetail = () => {
  const [detail, setDetail] = useState(null);
  const [species, setSpecies] = useState(null);
  const [evolutions, setEvolutions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDetail = useCallback(async (name) => {
    setLoading(true);
    setError(null);

    try {
      const pokemonData = await fetchPokemonByName(name);
      setDetail(pokemonData);

      try {
        const speciesData = await fetchPokemonSpecies(pokemonData.species.url);
        setSpecies(speciesData);

        if (speciesData.evolution_chain) {
          try {
            const evoData = await fetchEvolutionChain(speciesData.evolution_chain.url);
            const evoNames = [];
            const extractNames = (node) => {
              evoNames.push(node.species.name);
              node.evolves_to.forEach((child) => extractNames(child));
            };
            extractNames(evoData.chain);

            const evoDetails = await Promise.all(
              evoNames.map(async (n) => {
                const res = await fetchPokemonByName(n);
                return { name: n, sprite: res.sprites.front_default };
              })
            );
            setEvolutions(evoDetails);
          } catch {
            setEvolutions([]);
          }
        } else {
          setEvolutions([]);
        }
      } catch {
        setSpecies(null);
        setEvolutions([]);
      }
    } catch (err) {
      setError(err.message || 'Failed to load Pokemon details');
    } finally {
      setLoading(false);
    }
  }, []);

  const clearDetail = useCallback(() => {
    setDetail(null);
    setSpecies(null);
    setEvolutions([]);
    setError(null);
  }, []);

  return { detail, species, evolutions, loading, error, fetchDetail, clearDetail };
};

export default usePokemonDetail;
