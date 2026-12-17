import { lazy, Suspense, useState } from 'react';
import './App.css';
import type { MenuItem } from './entities/entities';
import { foodItemsContext } from './context/foodItemsContext';

// Carga diferida: el código de Foods no se descarga al abrir la página,
// sino la primera vez que se va a pintar (al pulsar "Pedir Comida")
const Foods = lazy(() => import('./components/Foods'));

function App() {
  const [isChooseFoodPage, setIsChooseFoodPage] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: 1,
      name: 'Hamburguesa de Pollo',
      quantity: 40,
      desc: 'Hamburguesa de pollo frito - lechuga, tomate, queso y mayonesa',
      price: 24,
      image: 'cb.jpg',
    },
    {
      id: 2,
      name: 'Hamburguesa Vegetariana',
      quantity: 30,
      desc: 'Hamburguesa verde - lechuga, tomate, queso vegano y mayonesa',
      price: 22,
      image: 'vb.jpg',
    },
    {
      id: 3,
      name: 'Patatas Fritas',
      quantity: 50,
      desc: 'Patatas crujientes con sal y perejil',
      price: 8,
      image: 'chips.jpg',
    },
    {
      id: 4,
      name: 'Helado',
      quantity: 30,
      desc: 'Helado casero de fresa con virutas de colores',
      price: 6,
      image: 'ic.jpg',
    },
  ]);

  // FoodOrder la llama a través del contexto: restamos el stock del producto pedido
  const handleQuantityUpdated = (id: number, quantity: number) => {
    setMenuItems(
      menuItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - quantity } : item
      )
    );
  };

  return (
    // El proveedor deja menuItems y handleQuantityUpdated a todo lo que hay dentro
    <foodItemsContext.Provider value={{ menuItems, onQuantityUpdated: handleQuantityUpdated }}>
      <div className="App">
        <button className="toggleButton" onClick={() => setIsChooseFoodPage(!isChooseFoodPage)}>
          {isChooseFoodPage ? 'Comprobación de disponibilidad' : 'Pedir Comida'}
        </button>
        <h3 className="title">Comida Rápida Online</h3>

        {!isChooseFoodPage && (
          <>
            <h4 className="subTitle">Menús</h4>
            <ul className="ulApp">
              {menuItems.map((item) => {
                return (
                  <li key={item.id} className="liApp">
                    <p>{item.name}</p>
                    <p>#{item.quantity}</p>
                  </li>
                );
              })}
            </ul>
          </>
        )}

        {/* Mientras llega el código de Foods se muestra el fallback */}
        <Suspense fallback={<div className="cargando">Cargando carta...</div>}>
          {isChooseFoodPage && (
            <Foods onReturnToMenu={() => setIsChooseFoodPage(false)} />
          )}
        </Suspense>
      </div>
    </foodItemsContext.Provider>
  );
}

export default App;
