import { useEffect, useState } from 'react';
import type { Matricula } from '../types/Matricula';

interface Props {
  matriculaEditar: Matricula | null;
  onGuardar: (matricula: Matricula) => void;
  onCancelar: () => void;
}

const vacia: Matricula = { id: 0, nombre: '', apellidos: '', email: '', curso: '' };

function FormularioMatricula({ matriculaEditar, onGuardar, onCancelar }: Props) {
  const [datos, setDatos] = useState<Matricula>(vacia);

  // Si App nos pasa una matrícula para editar, rellenamos el formulario con ella;
  // si no, lo dejamos vacío para dar de alta una nueva
  useEffect(() => {
    setDatos(matriculaEditar ?? vacia);
  }, [matriculaEditar]);

  function cambiar(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  }

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!datos.nombre.trim() || !datos.apellidos.trim() || !datos.email.trim() || !datos.curso) {
      alert('Rellena todos los campos');
      return;
    }
    onGuardar(datos);
    setDatos(vacia);
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h2>{matriculaEditar ? 'Editar matrícula' : 'Nueva matrícula'}</h2>

      <label>
        Nombre
        <input name="nombre" value={datos.nombre} onChange={cambiar} />
      </label>

      <label>
        Apellidos
        <input name="apellidos" value={datos.apellidos} onChange={cambiar} />
      </label>

      <label>
        Email
        <input type="email" name="email" value={datos.email} onChange={cambiar} />
      </label>

      <label>
        Curso
        <select name="curso" value={datos.curso} onChange={cambiar}>
          <option value="">-- Elige un curso --</option>
          <option value="DIRI">DIRI</option>
          <option value="DAW">DAW</option>
          <option value="PDM">PDM</option>
          <option value="PCC">PCC</option>
        </select>
      </label>

      <div className="botones">
        <button type="submit">{matriculaEditar ? 'Actualizar' : 'Matricular'}</button>
        {matriculaEditar && (
          <button type="button" className="secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioMatricula;
