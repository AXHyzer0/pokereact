import { memo } from 'react';
import PokemonCard from './PokemonCard';
import SkeletonCard from './SkeletonCard';

const MemoizedPokemonCard = memo(PokemonCard);

const PokemonGrid = ({ pokemons, loading, onCardClick }) => {
  return (
    <div className="pokedex-grid">
      {loading && pokemons.length === 0
        ? Array.from({ length: 20 }).map((_, i) => <SkeletonCard key={i} />)
        : pokemons.map((pokemon) => (
            <MemoizedPokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onClick={onCardClick}
            />
          ))}
    </div>
  );
};

export default PokemonGrid;
