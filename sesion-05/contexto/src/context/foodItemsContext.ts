import { createContext } from 'react';
import type { MenuItem } from '../entities/entities';

// Lo que comparte App con los componentes de dentro sin pasarlo por props
export interface FoodItemsContextType {
  menuItems: MenuItem[];
  onQuantityUpdated: (id: number, quantity: number) => void;
}

export const foodItemsContext = createContext<FoodItemsContextType | null>(null);
