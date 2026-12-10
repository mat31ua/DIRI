import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

// Requisito 4: página de ayuda con dos rutas anidadas.
// Las páginas hijas (FAQ y Referencia) se pintan donde está el <Outlet />.
const Ayuda: React.FC = () => {
  return (
    <section>
      <h1>Ayuda</h1>
      <nav className="subMenu">
        <NavLink to="/ayuda/faq">Preguntas más frecuentes</NavLink>
        <NavLink to="/ayuda/referencia">Referencia</NavLink>
      </nav>
      <Outlet />
    </section>
  );
};

export default Ayuda;
