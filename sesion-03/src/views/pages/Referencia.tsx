import React from 'react';

const Referencia: React.FC = () => {
  return (
    <div>
      <h2>Referencia</h2>
      <ul>
        <li><code>/</code>: página principal</li>
        <li><code>/productos</code>: todos los productos</li>
        <li><code>/productos/:categoria</code>: productos de una categoría</li>
        <li><code>/ayuda/faq</code> y <code>/ayuda/referencia</code>: ayuda</li>
      </ul>
    </div>
  );
};

export default Referencia;
