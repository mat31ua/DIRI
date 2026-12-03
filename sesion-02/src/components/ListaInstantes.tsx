import React from 'react';
import { dosCifras } from './types';
import type { Instante } from './types';

interface ListaInstantesProps {
  instantes: Instante[];
  onBorrar: (id: number) => void;
}

// Muestra la lista de instantes guardados que le pasa Reloj por props.
// Cada elemento tiene un botón que llama a onBorrar (la función borrarInstante de Reloj) con su id
const ListaInstantes: React.FC<ListaInstantesProps> = ({ instantes, onBorrar }) => {
  if (instantes.length === 0) {
    return <p className="vacio">Todavía no has guardado ningún instante.</p>;
  }

  return (
    <div className="listaInstantes">
      <h2>Instantes guardados</h2>
      <ul>
        {instantes.map((instante) => (
          <li key={instante.id}>
            <span>
              {dosCifras(instante.hora)}:{dosCifras(instante.minutos)}:{dosCifras(instante.segundos)}
            </span>
            <button className="borrar" onClick={() => onBorrar(instante.id)}>
              Borrar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaInstantes;
