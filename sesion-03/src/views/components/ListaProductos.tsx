import React from 'react';
import type { Producto } from '../../model/productosModel';

interface ListaProductosProps {
  productos: Producto[];
  idSeleccionado?: number;
  onSeleccionar: (id: number) => void;
}

// Requisito 2 y 2a: tabla con los productos (se ven el id y el nombre, y también el precio).
// Requisito 6: al hacer clic en una fila se selecciona el producto.
const ListaProductos: React.FC<ListaProductosProps> = ({ productos, idSeleccionado, onSeleccionar }) => {
  if (productos.length === 0) {
    return <p className="vacio">No hay productos que mostrar.</p>;
  }

  return (
    <table className="tablaProductos">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((producto) => (
          <tr
            key={producto.id}
            className={producto.id === idSeleccionado ? 'seleccionado' : ''}
            onClick={() => onSeleccionar(producto.id)}
          >
            <td>{producto.id}</td>
            <td>{producto.nombre}</td>
            <td>{producto.precio} €</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ListaProductos;
