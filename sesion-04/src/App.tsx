import { useState } from 'react';
import type { ChangeEvent } from 'react';
import './App.css';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolList/EnrolList';
import type { Student } from './entities/Student';

// App hace de intermediario entre los dos componentes hermanos (EnrolmentForm y EnrolList)
function App() {
  const [program, setProgram] = useState('UG');
  const [ugEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);
  // Estudiante que el formulario acaba de crear o actualizar (se le pasa a la lista)
  const [student, setStudent] = useState<Student>();
  // Estudiante que la lista quiere editar (se le pasa al formulario)
  const [editingStudent, setEditingStudent] = useState<Student>();

  const handleChangeEnrolments = (updateEnrolments: number) => {
    if (program === 'UG') {
      setUGEnrolments(updateEnrolments);
    } else {
      setPGEnrolments(updateEnrolments);
    }
  };

  const handleChangeProgram = (event: ChangeEvent<HTMLInputElement>) => {
    setProgram(event.target.value);
  };

  const selectedEnrolments = (): number => {
    return program === 'UG' ? ugEnrolments : pgEnrolments;
  };

  const handleStudentRemoved = (removed: Student): void => {
    if (removed.program === 'UG') {
      setUGEnrolments(ugEnrolments - 1);
    } else {
      setPGEnrolments(pgEnrolments - 1);
    }
  };

  // Al pulsar editar en la lista: marcamos sus estudios y se lo pasamos al formulario.
  // Hacemos una copia para que el formulario reciba siempre un objeto nuevo
  // (así funciona aunque se edite dos veces seguidas el mismo estudiante).
  const handleStudentEditing = (selected: Student): void => {
    setProgram(selected.program);
    setEditingStudent({ ...selected });
  };

  return (
    <div className="App">
      <div className="programs">
        <ul className="ulEnrol">
          <li className="parentLabels">
            <label>
              <input
                type="radio"
                value="UG"
                name="programGroup"
                checked={program === 'UG'}
                onChange={handleChangeProgram}
              />
              Grado
            </label>
            <label>
              <input
                type="radio"
                value="PG"
                name="programGroup"
                checked={program === 'PG'}
                onChange={handleChangeProgram}
              />
              Postgrado
            </label>
          </li>
          <li>
            Matriculaciones actuales ({program}): {selectedEnrolments()}
          </li>
        </ul>
      </div>

      <EnrolmentForm
        chosenProgram={program}
        onChangeEnrolments={handleChangeEnrolments}
        currentEnrolments={selectedEnrolments()}
        onStudentChanged={setStudent}
        editingStudent={editingStudent}
      />
      <EnrolList
        student={student}
        onStudentRemoved={handleStudentRemoved}
        onStudentEditing={handleStudentEditing}
      />
    </div>
  );
}

export default App;
