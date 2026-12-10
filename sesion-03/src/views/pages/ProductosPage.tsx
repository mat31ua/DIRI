import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIAS } from '../../model/productosModel';
import { ProductosViewModel } from '../../viewmodel/ProductosViewModel';
import { useProductosViewModel } from '../../viewmodel/useProductosViewModel';
import Buscador from '../components/Buscador';
import ListaProductos from '../components/ListaProductos';
import DetalleProducto from '../components/DetalleProducto';
import ModalNoEncontrado from '../components/ModalNoEncontrado';

// Una sola instancia del ViewModel para toda la aplicación
const viewModel = new ProductosViewModel();

// VISTA: página de productos. Solo pinta lo que le da el ViewModel y le pasa las acciones del usuario.
const ProductosPage: React.FC = () => {
  // Requisito 2b: parámetro opcional de la ruta (undefined si no se recibe)
  const { categoria } = useParams();

  const {
    productos,
    seleccionado,
    filtro,
    noEncontrado,
    seleccionar,
    buscar,
    setFiltro,
    cerrarAviso,
  } = useProductosViewModel(viewModel, categoria);

  return (
    <section>
      <h1>{categoria ? `Productos de ${categoria}` : 'Todos los productos'}</h1>

      <nav className="categorias">
        <Link to="/productos">Todos</Link>
        {CATEGORIAS.map((c) => (
          <Link key={c} to={`/productos/${c}`}>
            {c}
          </Link>
        ))}
      </nav>

      <div className="herramientas">
        {/* Requisito 7: buscador */}
        <Buscador onBuscar={buscar} />

        {/* Requisito opcional: filtrar la lista por el contenido del nombre */}
        <input
          className="filtro"
          type="text"
          placeholder="Filtrar la lista..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
      </div>

      <div className="productos">
        <ListaProductos
          productos={productos}
          idSeleccionado={seleccionado?.id}
          onSeleccionar={seleccionar}
        />

        {/* Requisito 6: cuadro con el producto seleccionado */}
        {seleccionado && <DetalleProducto producto={seleccionado} />}
      </div>

      {/* Requisito 7b: diálogo modal si la búsqueda no encuentra nada */}
      {noEncontrado && <ModalNoEncontrado onCerrar={cerrarAviso} />}
    </section>
  );
};

export default ProductosPage;
