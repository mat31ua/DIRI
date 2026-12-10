import React from 'react';

interface ModalNoEncontradoProps {
  onCerrar: () => void;
}

// Requisito 7b: diálogo modal que avisa de que la búsqueda no ha encontrado nada.
// El fondo oscuro tapa la página para que no se pueda usar hasta cerrarlo.
const ModalNoEncontrado: React.FC<ModalNoEncontradoProps> = ({ onCerrar }) => {
  return (
    <div className="fondoModal">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="tituloModal">
        <h2 id="tituloModal">No encontrado</h2>
        <p>No hay ningún producto que coincida con la búsqueda.</p>
        <button onClick={onCerrar}>Cerrar</button>
      </div>
    </div>
  );
};

export default ModalNoEncontrado;
