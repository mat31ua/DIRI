import React from 'react';
import { dosCifras } from './types';
import type { Instante } from './types';

interface ListaInstantesProps {
  instantes: Instante[];
}

// Muestra la lista de instantes guardados que le pasa Reloj por props
const ListaInstantes: React.FC<ListaInstantesProps> = ({ instantes }) => {
  if (instantes.length === 0) {
    return <p className="vacio">Todavía no has guardado ningún instante.</p>;
  }

  return (
    <div className="listaInstantes">
      <h2>Instantes guardados</h2>
      <ul>
        {instantes.map((instante) => (
          <li key={instante.id}>
            {dosCifras(instante.hora)}:{dosCifras(instante.minutos)}:{dosCifras(instante.segundos)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaInstantes;
