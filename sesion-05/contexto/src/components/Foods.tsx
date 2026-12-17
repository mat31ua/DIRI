import { useContext, useState } from 'react';
import type { MenuItem } from '../entities/entities';
import { foodItemsContext } from '../context/foodItemsContext';
import FoodOrder from './FoodOrder';

interface FoodsProps {
  onReturnToMenu: () => void;
}

function Foods(props: FoodsProps) {
  // Producto pulsado en la carta (undefined = se muestra la carta)
  const [selectedFood, setSelectedFood] = useState<MenuItem>();

  // Los productos ya no llegan por props: los leemos del contexto
  const context = useContext(foodItemsContext);
  if (!context) {
    throw new Error('Foods tiene que estar dentro de foodItemsContext.Provider');
  }
  const { menuItems } = context;

  if (selectedFood) {
    const food = menuItems.find((item) => item.id === selectedFood.id) ?? selectedFood;
    return (
      <FoodOrder
        food={food}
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
        {menuItems.map((item) => {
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
