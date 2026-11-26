# Sesión 01 – Registro de tareas

Proyecto de Vite + React + TypeScript. El ejemplo `TaskLogging`, que venía como un solo componente de clase, está pasado a componente funcional y dividido en dos subcomponentes.

## Estructura

```
src/
├── App.tsx                  -> renderiza <TaskLogging />
└── components/
    ├── TaskLogging.tsx      -> componente contenedor: junta Header y Content
    ├── Header.tsx           -> cabecera: título "Registro de Tareas" y buscador
    └── Content.tsx          -> lista de tareas con avatar, hora y descripción
public/images/               -> avatares (curro.jpg, francisca.jpg, paco.jpg, quica.jpg)
```

## Cómo se juntan

`App` renderiza `TaskLogging`. `TaskLogging` es un componente funcional (`React.FC`) que dibuja el marco (`notificationsFrame` > `panel`) e importa `Header` y `Content`, que coloca uno detrás de otro dentro del panel. Cada subcomponente es también un componente funcional que devuelve su parte del JSX: `Header` el bloque `.header` y `Content` el bloque `.content` con las tareas. Ninguno recibe props, porque de momento los datos están escritos en el propio JSX.

## Ejecutar

```bash
npm install
npm run dev
```
