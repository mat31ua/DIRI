import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

// Requisito 1: menú de navegación. NavLink añade la clase "active" al enlace de la página actual.
// Requisito 5: el botón "Ayuda" usa navigate para ir a la página de ayuda.
const Menu: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const enAyuda = location.pathname.startsWith('/ayuda');

  return (
    <header className="menu">
      <span className="marca">Tienda DIRI</span>
      <nav>
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/productos">Productos</NavLink>
      </nav>
      <button
        className={enAyuda ? 'botonAyuda active' : 'botonAyuda'}
        onClick={() => navigate('/ayuda')}
      >
        Ayuda
      </button>
    </header>
  );
};

export default Menu;
