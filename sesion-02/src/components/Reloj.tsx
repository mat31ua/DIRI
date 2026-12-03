import React, { useEffect, useState } from 'react';
import HoraActual from './HoraActual';
import ListaInstantes from './ListaInstantes';
import type { Instante } from './types';

const Reloj: React.FC = () => {
  // Estado: la fecha y hora actual, que se actualiza cada segundo
  const [ahora, setAhora] = useState<Date>(new Date());
  // Estado: la lista de instantes guardados con el botón.
  // Se inicializa con una función (inicialización diferida): React solo la ejecuta
  // en el primer render, para leer de localStorage los instantes guardados antes.
  const [instantes, setInstantes] = useState<Instante[]>(() => {
    const saved = localStorage.getItem('instants');
    return saved ? JSON.parse(saved) : [];
  });

  // Efecto: al montar el componente arranca un intervalo que cada 1000 ms guarda la hora nueva.
  // El array vacío [] hace que solo se ejecute una vez; la función que devuelve
  // para el intervalo cuando el componente se desmonta.
  useEffect(() => {
    const interval = setInterval(() => {
      setAhora(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Efecto: cada vez que cambia la lista de instantes, la guarda en localStorage
  useEffect(() => {
    localStorage.setItem('instants', JSON.stringify(instantes));
  }, [instantes]);

  // Guarda el instante actual creando un array nuevo (no se usa push)
  const guardarInstante = () => {
    const nuevo: Instante = {
      id: Date.now(),
      hora: ahora.getHours(),
      minutos: ahora.getMinutes(),
      segundos: ahora.getSeconds(),
    };
    setInstantes([...instantes, nuevo]);
  };

  // Borra un instante: crea una lista nueva sin el instante con ese id (filter no modifica la original)
  const borrarInstante = (id: number) => {
    setInstantes(instantes.filter((instante) => instante.id !== id));
  };

  return (
    <div className="reloj">
      <h1>Reloj</h1>
      <HoraActual
        hora={ahora.getHours()}
        minutos={ahora.getMinutes()}
        segundos={ahora.getSeconds()}
      />
      <button onClick={guardarInstante}>Guardar instante</button>
      <ListaInstantes instantes={instantes} onBorrar={borrarInstante} />
    </div>
  );
};

export default Reloj;
