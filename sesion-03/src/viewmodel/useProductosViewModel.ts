// Hook que une el ViewModel con React.
// Se suscribe al ViewModel y, cada vez que este avisa de un cambio, fuerza un nuevo render
// para que la vista lea los datos actualizados.
import { useEffect, useState } from 'react';
import { ProductosViewModel } from './ProductosViewModel';

export const useProductosViewModel = (viewModel: ProductosViewModel, categoria?: string) => {
  // Contador que solo sirve para que React vuelva a pintar cuando cambia el ViewModel
  const [, setVersion] = useState(0);

  useEffect(() => {
    // Nos suscribimos a los cambios del ViewModel
    const unsubscribe = viewModel.subscribe(() => {
      setVersion((v) => v + 1);
    });

    // Al desmontar el componente, nos desuscribimos
    return () => unsubscribe();
  }, [viewModel]);

  return {
    productos: viewModel.getProductos(categoria),
    seleccionado: viewModel.getSeleccionado(),
    filtro: viewModel.getFiltro(),
    noEncontrado: viewModel.isNoEncontrado(),
    seleccionar: (id: number) => viewModel.seleccionar(id),
    buscar: (texto: string) => viewModel.buscar(texto, categoria),
    setFiltro: (texto: string) => viewModel.setFiltro(texto),
    cerrarAviso: () => viewModel.cerrarAviso(),
  };
};
