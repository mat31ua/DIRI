import { useContext, useState } from 'react';
import type { MouseEventHandler } from 'react';
import type { MenuItem } from '../entities/entities';
import { foodItemsContext } from '../context/foodItemsContext';

interface FoodOrderProps {
  food: MenuItem;
  onReturnToMenu: MouseEventHandler<HTMLButtonElement> | undefined;
}

function FoodOrder(props: FoodOrderProps) {
  const [quantity, setQuantity] = useState(1); // cantidad pedida
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isOrdered, setIsOrdered] = useState(false); // si ya se ha enviado el pedido

  // La función para actualizar el stock la sacamos del contexto, no de las props
  const context = useContext(foodItemsContext);
  if (!context) {
    throw new Error('FoodOrder tiene que estar dentro de foodItemsContext.Provider');
  }
  const { onQuantityUpdated } = context;

  // El precio total se calcula con la cantidad: al cambiarla se actualiza solo
  const totalAmount = props.food.price * quantity;

  const handleClick = () => {
    // Avisamos a App (por el contexto) de la cantidad elegida para que actualice el stock
    onQuantityUpdated(props.food.id, quantity);
    setIsOrdered(true);
  };

  return (
    <div className="foodOrder">
      <h4 className="foodTitle">{props.food.name}</h4>
      <img className="orderImg" src={`/images/${props.food.image}`} alt={props.food.name} />

      <div className="orderBox">
        <p className="orderDesc">{props.food.desc}</p>
        <p className="foodPrice">{totalAmount}€</p>

        <label className="orderRow">
          Cantidad
          <input
            type="number"
            min={1}
            max={props.food.quantity}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            disabled={isOrdered}
          />
        </label>

        <input
          type="text"
          placeholder="Tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isOrdered}
        />
        <input
          type="tel"
          placeholder="Tu teléfono"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          disabled={isOrdered}
        />

        <div className="orderButtons">
          <button
            className="btnEnviar"
            onClick={handleClick}
            disabled={isOrdered || !name.trim() || !phone.trim() || quantity < 1 || quantity > props.food.quantity}
          >
            Enviar pedido
          </button>
          <button className="btnVolver" onClick={props.onReturnToMenu}>
            Volver al menú
          </button>
        </div>

        {isOrdered && (
          <p className="orderMsg">Pedido enviado. Recibirá un SMS una vez esté listo para recoger.</p>
        )}
      </div>
    </div>
  );
}

export default FoodOrder;
