# Sesión 02 – Reloj con estados interactivo

Reloj que muestra la hora, los minutos y los segundos actuales, con un botón para guardar el instante actual y una lista con todos los instantes guardados.

## Componentes

| Componente | Props | Estado | Efectos |
|---|---|---|---|
| `Reloj` | – | `ahora` (Date actual) e `instantes` (lista guardada) | `useEffect` con `setInterval` de 1000 ms que actualiza `ahora`; lo para con `clearInterval` al desmontarse |
| `HoraActual` | `hora`, `minutos`, `segundos` | – | – |
| `ListaInstantes` | `instantes` | – | – |

`types.ts` tiene la interfaz `Instante` y la función `dosCifras` para mostrar `07` en vez de `7`.

## Ejecutar

```bash
npm install
npm run dev
```
