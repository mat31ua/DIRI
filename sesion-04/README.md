# Sesión 04 – Aplicación de matriculación (CRUD)

Aplicación de la sesión 4 hecha con Vite + React + TypeScript, siguiendo las diapositivas: formulario (`EnrolmentForm`), lista (`EnrolList`, con `DetailsList` de FluentUI) y `App` como intermediario entre los dos, con alta, edición y borrado. Incluye CSS propio (parte opcional).

Se usa React 18 porque `@fluentui/react` v8 no es compatible con React 19.

## Estructura

```
src/
├── entities/Student.ts                    -> tipo Student (id opcional)
├── components/EnrolmentForm/              -> formulario de alta / edición (+ CSS)
├── components/EnrolList/                  -> lista con acciones editar y borrar (+ CSS)
└── App.tsx                                -> tipo de estudio, contadores y comunicación entre hermanos
```

## Cómo se comunican

- **Alta:** el formulario crea un `Student` sin `id` y llama a `onStudentChanged`. App lo guarda en su estado `student` y se lo pasa a `EnrolList`, que le asigna un id con `uuid` y lo añade.
- **Edición:** `EnrolList` llama a `onStudentEditing`. App guarda `editingStudent` y se lo pasa al formulario, que carga los datos y cambia el botón a "Actualizar". Al enviar, el `Student` lleva el `id`, y `EnrolList` lo busca y lo reemplaza.
- **Borrado:** `EnrolList` quita el estudiante con `filter` y avisa a App con `onStudentRemoved` para restar del contador.

## Ejecutar

```bash
npm install
npm run dev
```
