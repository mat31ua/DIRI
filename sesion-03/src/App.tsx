import { Route, Routes } from 'react-router-dom';
import Menu from './views/components/Menu';
import Inicio from './views/pages/Inicio';
import ProductosPage from './views/pages/ProductosPage';
import Ayuda from './views/pages/Ayuda';
import PreguntasFrecuentes from './views/pages/PreguntasFrecuentes';
import Referencia from './views/pages/Referencia';
import NoEncontrada from './views/pages/NoEncontrada';

function App() {
  return (
    <>
      {/* Requisito 1: el menú está fuera de <Routes>, así que se ve siempre en todas las páginas */}
      <Menu />

      <main className="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />

          {/* Requisito 2b: ":categoria?" es un parámetro opcional.
              /productos muestra todos y /productos/informatica solo los de esa categoría */}
          <Route path="/productos/:categoria?" element={<ProductosPage />} />

          {/* Requisito 4: página de ayuda con dos rutas anidadas (se pintan en su <Outlet />) */}
          <Route path="/ayuda" element={<Ayuda />}>
            <Route path="faq" element={<PreguntasFrecuentes />} />
            <Route path="referencia" element={<Referencia />} />
          </Route>

          {/* Requisito 3: cualquier otra ruta muestra la página de "ruta no encontrada" */}
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
