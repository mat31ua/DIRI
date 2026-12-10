import React from 'react';
import { Link } from 'react-router-dom';

const Inicio: React.FC = () => {
  return (
    <section>
      <h1>Página principal</h1>
      <p>Bienvenido a la tienda de la sesión 3 de DIRI.</p>
      <p>
        <Link to="/productos">Ver todos los productos</Link>
      </p>
    </section>
  );
};

export default Inicio;
