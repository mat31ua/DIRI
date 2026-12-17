import { useState } from 'react';
import type { Matricula } from './types/Matricula';
import FormularioMatricula from './components/FormularioMatricula';
import ListaMatriculas from './components/ListaMatriculas';

function App() {
  const [matriculas, setMatriculas] = useState<Matricula[]>([]);
  const [matriculaEditar, setMatriculaEditar] = useState<Matricula | null>(null);

  // El formulario nos devuelve los datos y aquí decidimos qué hacer con ellos:
  // si la matrícula ya tiene id es que existe y se actualiza; si no, se crea
  function guardar(matricula: Matricula) {
    if (matricula.id) {
      setMatriculas(matriculas.map((m) => (m.id === matricula.id ? matricula : m)));
    } else {
      setMatriculas([...matriculas, { ...matricula, id: Date.now() }]);
    }
    setMatriculaEditar(null);
  }

  function borrar(id: number) {
    setMatriculas(matriculas.filter((m) => m.id !== id));
    if (matriculaEditar?.id === id) {
      setMatriculaEditar(null);
    }
  }

  return (
    <main className="app">
      <h1>Matriculación</h1>
      <FormularioMatricula
        matriculaEditar={matriculaEditar}
        onGuardar={guardar}
        onCancelar={() => setMatriculaEditar(null)}
      />
      <ListaMatriculas
        matriculas={matriculas}
        onEditar={setMatriculaEditar}
        onBorrar={borrar}
      />
    </main>
  );
}

export default App;
