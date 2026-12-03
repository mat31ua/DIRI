import React from 'react';
import { dosCifras } from './types';

interface HoraActualProps {
  hora: number;
  minutos: number;
  segundos: number;
}

// Muestra la hora que le pasa Reloj por props (no tiene estado propio)
const HoraActual: React.FC<HoraActualProps> = ({ hora, minutos, segundos }) => {
  return (
    <div className="horaActual">
      {dosCifras(hora)}:{dosCifras(minutos)}:{dosCifras(segundos)}
    </div>
  );
};

export default HoraActual;
