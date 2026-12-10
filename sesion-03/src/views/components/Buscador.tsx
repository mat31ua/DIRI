import React, { useState } from 'react';

interface BuscadorProps {
  onBuscar: (texto: string) => void;
}

// Requisito 7: buscador. El texto escrito es estado local de la vista;
// al pulsar "Buscar" se le pasa al ViewModel (a través de onBuscar).
const Buscador: React.FC<BuscadorProps> = ({ onBuscar }) => {
  const [texto, setTexto] = useState('');

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    onBuscar(texto);
  };

  return (
    <form className="buscador" onSubmit={enviar}>
      <input
        type="text"
        placeholder="Buscar por id o nombre"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
};

export default Buscador;
