import React from 'react';
import type { Producto } from '../../model/productosModel';

interface DetalleProductoProps {
  producto: Producto;
}

// Requisito 6: cuadro con el producto seleccionado y todos sus campos
const DetalleProducto: React.FC<DetalleProductoProps> = ({ producto }) => {
  return (
    <aside className="detalle">
      <h2>Producto seleccionado</h2>
      <dl>
        <dt>ID</dt>
        <dd>{producto.id}</dd>
        <dt>Nombre</dt>
        <dd>{producto.nombre}</dd>
        <dt>Precio</dt>
        <dd>{producto.precio} €</dd>
        <dt>Categoría</dt>
        <dd>{producto.categoria}</dd>
      </dl>
    </aside>
  );
};

export default DetalleProducto;
