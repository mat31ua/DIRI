// MODELO: los datos y el acceso a ellos (aquí simulamos una API).
// No sabe nada de React ni de cómo se van a mostrar los datos.

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
}

export const CATEGORIAS: string[] = ['informatica', 'hogar', 'deportes'];

// Requisito 2: diccionario de items. La clave es el id del producto.
const productos: Record<number, Producto> = {
  1: { id: 1, nombre: 'Portátil 14"', precio: 899, categoria: 'informatica' },
  2: { id: 2, nombre: 'Ratón inalámbrico', precio: 25, categoria: 'informatica' },
  3: { id: 3, nombre: 'Teclado mecánico', precio: 79, categoria: 'informatica' },
  4: { id: 4, nombre: 'Cafetera', precio: 59, categoria: 'hogar' },
  5: { id: 5, nombre: 'Lámpara de escritorio', precio: 32, categoria: 'hogar' },
  6: { id: 6, nombre: 'Juego de sartenes', precio: 45, categoria: 'hogar' },
  7: { id: 7, nombre: 'Balón de fútbol', precio: 20, categoria: 'deportes' },
  8: { id: 8, nombre: 'Esterilla de yoga', precio: 18, categoria: 'deportes' },
  9: { id: 9, nombre: 'Raqueta de pádel', precio: 110, categoria: 'deportes' },
};

// Simulamos una llamada a una API que devuelve el diccionario de productos
export const fetchProductosFromAPI = async (): Promise<Record<number, Producto>> => {
  // Aquí se haría una llamada real al API (fetch)
  return { ...productos };
};
