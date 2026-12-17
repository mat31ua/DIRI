import { useEffect, useState } from 'react';
import { DetailsList, SelectionMode } from '@fluentui/react/lib/DetailsList';
import type { IColumn } from '@fluentui/react/lib/DetailsList';
import { initializeIcons } from '@fluentui/react/lib/Icons';
import { MdEdit, MdDelete } from 'react-icons/md';
import { v4 as uuidv4 } from 'uuid';
import type { Student } from '../../entities/Student';
import './EnrolList.css';

initializeIcons(); // requerido por FluentUI

interface EnrolListProps {
  student?: Student;
  onStudentRemoved: (student: Student) => void;
  onStudentEditing: (student: Student) => void;
}

function EnrolList(props: EnrolListProps) {
  const [items, setItems] = useState<Student[]>([]);

  const columns: IColumn[] = [
    { key: 'fname', name: 'Nombre', fieldName: 'firstName', minWidth: 90, maxWidth: 200, isResizable: true },
    { key: 'lname', name: 'Apellidos', fieldName: 'lastName', minWidth: 90, maxWidth: 200, isResizable: true },
    { key: 'program', name: 'Estudios', fieldName: 'program', minWidth: 60, maxWidth: 200, isResizable: true },
    {
      key: 'actions',
      name: 'Acciones',
      fieldName: 'actions',
      minWidth: 100,
      maxWidth: 150,
      isResizable: true,
      onRender: (item: Student) => (
        <div className="acciones">
          <MdEdit title="Editar" onClick={() => handleEdit(item)} />
          <MdDelete title="Borrar" onClick={() => handleDelete(item)} />
        </div>
      ),
    },
  ];

  // Cada vez que App nos pasa un estudiante nuevo decidimos si es un alta o una actualización
  useEffect(() => {
    if (props.student) {
      const currentID = props.student.id;
      if (currentID === undefined) {
        // ALTA: no tiene id, así que le damos uno y lo añadimos al final de la lista
        const student: Student = { ...props.student, id: uuidv4() };
        setItems((prevItems) => [...prevItems, student]);
      } else {
        // ACTUALIZACIÓN: ya tiene id, así que buscamos ese estudiante y lo reemplazamos
        setItems((prevItems) => {
          const studentIndex = prevItems.findIndex((item) => item.id === currentID);
          if (studentIndex === -1) {
            console.log('No encontramos el estudiante con ID ' + currentID);
            return prevItems;
          }
          const updatedItems = [...prevItems];
          updatedItems[studentIndex] = { ...props.student! };
          return updatedItems;
        });
      }
    }
  }, [props.student]);

  // Borrado: creamos una lista nueva sin ese estudiante y avisamos a App para el contador
  const handleDelete = (item: Student) => {
    setItems(items.filter((i) => i.id !== item.id));
    props.onStudentRemoved(item);
  };

  // Edición: avisamos a App, que se lo pasará al formulario
  const handleEdit = (item: Student) => {
    props.onStudentEditing(item);
  };

  return (
    <div className="enrolList">
      <DetailsList items={items} columns={columns} selectionMode={SelectionMode.none} />
    </div>
  );
}

export default EnrolList;
