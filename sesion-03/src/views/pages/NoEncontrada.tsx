import React from 'react';
import { Link } from 'react-router-dom';

// Requisito 3: página de "ruta no encontrada" (ruta "*")
const NoEncontrada: React.FC = () => {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <p>La dirección que has escrito no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
};

export default NoEncontrada;
