// El id es opcional: si no tiene id es un estudiante nuevo; si lo tiene, se está editando
export interface Student {
  id?: string;
  firstName: string;
  lastName: string;
  program: string;
}
