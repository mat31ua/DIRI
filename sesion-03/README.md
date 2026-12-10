# Sesión 03 – Aplicación MVVM con enrutado

Tienda de ejemplo hecha con Vite + React + TypeScript + React Router, siguiendo el patrón MVVM.

## Capas

- **Modelo** (`src/model/productosModel.ts`): la interfaz `Producto`, el diccionario de productos (clave = id) y `fetchProductosFromAPI`, que simula una API.
- **ViewModel** (`src/viewmodel/ProductosViewModel.ts`): clase sin React que guarda el estado (productos, seleccionado, filtro, aviso de no encontrado) y la lógica (filtrar por categoría y texto, seleccionar, buscar). Avisa de los cambios con `subscribe` / `notifyChange`.
- **Hook** (`src/viewmodel/useProductosViewModel.ts`): conecta el ViewModel con React. Se suscribe y fuerza un nuevo render cuando el ViewModel cambia.
- **Vista** (`src/views`): componentes y páginas que solo pintan los datos y llaman a las acciones del ViewModel.

## Requisitos

| Requisito | Dónde |
|---|---|
| 1. Menú siempre visible con la página activa | `Menu.tsx` (`NavLink`), colocado en `App.tsx` fuera de `<Routes>` |
| 2. Diccionario de items y tabla con id y nombre | `productosModel.ts`, `ListaProductos.tsx` |
| 2b. Parámetro opcional | Ruta `/productos/:categoria?` en `App.tsx`, `useParams` en `ProductosPage.tsx` |
| 3. Ruta no encontrada | Ruta `*` → `NoEncontrada.tsx` |
| 4. Ayuda con dos rutas anidadas | `/ayuda/faq` y `/ayuda/referencia`, `<Outlet />` en `Ayuda.tsx` |
| 5. Botón del menú que lleva a Ayuda | `Menu.tsx` (`useNavigate`) |
| 6. Cuadro con el item seleccionado | `DetalleProducto.tsx` |
| 7. Buscador (7a selecciona, 7b modal) | `Buscador.tsx`, `buscar()` del ViewModel, `ModalNoEncontrado.tsx` |
| Opcional: filtrar por contenido | Campo "Filtrar la lista..." y `setFiltro()` del ViewModel |

## Ejecutar

```bash
npm install
npm run dev
```
