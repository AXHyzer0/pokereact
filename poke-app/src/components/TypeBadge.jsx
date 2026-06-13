import { TYPE_COLORS } from '../services/pokemonApi';

const TypeBadge = ({ type }) => {
  const bgColor = TYPE_COLORS[type] || '#777';

  return (
    <span
      className="type-badge"
      style={{ backgroundColor: bgColor }}
    >
      {type}
    </span>
  );
};

export default TypeBadge;
