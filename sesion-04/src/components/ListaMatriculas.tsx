import type { Matricula } from '../types/Matricula';

interface Props {
  matriculas: Matricula[];
  onEditar: (matricula: Matricula) => void;
  onBorrar: (id: number) => void;
}

function ListaMatriculas({ matriculas, onEditar, onBorrar }: Props) {
  if (matriculas.length === 0) {
    return <p className="vacio">Todavía no hay matrículas.</p>;
  }

  return (
    <table className="lista">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Apellidos</th>
          <th>Email</th>
          <th>Curso</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {matriculas.map((m) => (
          <tr key={m.id}>
            <td>{m.nombre}</td>
            <td>{m.apellidos}</td>
            <td>{m.email}</td>
            <td>{m.curso}</td>
            <td className="acciones">
              <button onClick={() => onEditar(m)}>Editar</button>
              <button className="peligro" onClick={() => onBorrar(m.id)}>
                Borrar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ListaMatriculas;
