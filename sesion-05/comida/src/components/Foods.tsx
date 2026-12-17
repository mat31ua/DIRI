import { useState } from 'react';
import type { MenuItem } from '../entities/entities';
import FoodOrder from './FoodOrder';

interface FoodsProps {
  foodItems: MenuItem[];
  onQuantityUpdated: (id: number, quantity: number) => void;
  onReturnToMenu: () => void;
}

function Foods(props: FoodsProps) {
  // Producto pulsado en la carta (undefined = se muestra la carta)
  const [selectedFood, setSelectedFood] = useState<MenuItem>();

  // Si hay un producto seleccionado mostramos su pedido.
  // Foods solo pasa la cantidad hacia App (props drilling): no la usa para nada.
  if (selectedFood) {
    const food = props.foodItems.find((item) => item.id === selectedFood.id) ?? selectedFood;
    return (
      <FoodOrder
        food={food}
        onQuantityUpdated={props.onQuantityUpdated}
        onReturnToMenu={() => {
          setSelectedFood(undefined);
          props.onReturnToMenu();
        }}
      />
    );
  }

  return (
    <>
      <h4 className="foodTitle">Carta</h4>
      <p className="foodHint">Pulsa sobre cada producto para añadirlo</p>
      <ul className="ulFoods">
        {props.foodItems.map((item) => {
          return (
            <li key={item.id} className="liFoods" onClick={() => setSelectedFood(item)}>
              <img className="foodImg" src={`/images/${item.image}`} alt={item.name} />
              <div className="foodItem">
                <p className="foodDesc">{item.desc}</p>
                <p className="foodPrice">{item.price}€</p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default Foods;
