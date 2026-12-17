import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { Student } from '../../entities/Student';
import './EnrolmentForm.css';

interface EnrolmentFormProps {
  chosenProgram: string;
  currentEnrolments: number;
  onChangeEnrolments: (updateEnrolments: number) => void;
  onStudentChanged: (student: Student) => void;
  editingStudent?: Student;
}

function EnrolmentForm(props: EnrolmentFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [welcomeMessage, setWelcomeMessage] = useState('');
  const [btnTitle, setBtnTitle] = useState('Registrar');
  // Si hay un id, el formulario está editando a ese estudiante; si es undefined, es un alta
  const [editingStudentID, setEditingStudentID] = useState<string>();
  const [editingProgram, setEditingProgram] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Cuando App nos pasa un estudiante para editar, cargamos sus datos en el formulario
  useEffect(() => {
    if (props.editingStudent) {
      setEditingStudentID(props.editingStudent.id);
      setEditingProgram(props.editingStudent.program);
      setFirstName(props.editingStudent.firstName);
      setLastName(props.editingStudent.lastName);
      setBtnTitle('Actualizar');
    }
  }, [props.editingStudent]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // evitamos que el navegador recargue la página

    // Miramos qué botón ha enviado el formulario: si es "Cancelar" no guardamos nada
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLInputElement;
    if (!submitter || submitter.value !== 'Cancelar') {
      setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);

      // Solo sumamos una matrícula si es un alta, no al actualizar
      if (editingStudentID === undefined) {
        props.onChangeEnrolments(props.currentEnrolments + 1);
      }

      const student: Student = {
        id: editingStudentID, // undefined = alta nueva; con valor = actualización
        firstName: firstName,
        lastName: lastName,
        // al actualizar se mantiene el tipo de estudio que ya tenía
        program: editingStudentID === undefined ? props.chosenProgram : editingProgram,
      };
      props.onStudentChanged(student);
    }

    // Dejamos el formulario vacío y preparado para un alta nueva
    setEditingStudentID(undefined);
    setFirstName('');
    setLastName('');
    setBtnTitle('Registrar');
    nameInputRef.current?.focus(); // situamos el cursor en el campo Nombre
  };

  return (
    <div>
      <form className="enrolForm" onSubmit={handleSubmit}>
        <h1>Datos del estudiante - {props.chosenProgram}</h1>
        <label>Nombre:</label>
        <input
          type="text"
          name="fname"
          onChange={(event) => setFirstName(event.target.value)}
          ref={nameInputRef}
          value={firstName}
        />
        <label>Apellidos:</label>
        <input
          type="text"
          name="lname"
          onChange={(event) => setLastName(event.target.value)}
          value={lastName}
        />
        <div className="botones">
          <input type="submit" value={btnTitle} />
          <input type="submit" value="Cancelar" className="secundario" />
          <label id="studentMsg" className="message">
            {welcomeMessage}
          </label>
        </div>
      </form>
    </div>
  );
}

export default EnrolmentForm;
