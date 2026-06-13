import ThemeToggle from './ThemeToggle';

const Header = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: 'pokedex', label: 'PokeDex' },
    { id: 'items', label: 'Items' },
    { id: 'moves', label: 'Moves' },
  ];

  return (
    <header className="topbar">
      <div className="logo-container">
        <div className="logo-placeholder">ProyeDEX</div>
      </div>

      <nav className="top-nav">
        {navItems.map((item) => (
          <a
            key={item.id}
            href="#"
            className={currentPage === item.id ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
            }}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#"
          className={`team-builder-btn ${currentPage === 'team' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('team');
          }}
          title="Team Builder"
        >
          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
            alt="Team Builder"
          />
        </a>
      </nav>

      <ThemeToggle />
    </header>
  );
};

export default Header;
