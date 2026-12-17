# Sesión 05 – Contexto (AC 5.2)

Copia de `sesion-05/comida` (AC 5.1) cambiando el props drilling por un contexto.

```bash
npm install
npm run dev
```

- `src/context/foodItemsContext.ts` → `createContext` con `menuItems` y `onQuantityUpdated`
- `src/App.tsx` → `<foodItemsContext.Provider>` envuelve toda la app
- `src/components/Foods.tsx` → lee `menuItems` con `useContext` (ya no recibe `foodItems`)
- `src/components/FoodOrder.tsx` → lee `onQuantityUpdated` con `useContext` (ya no la recibe por props)
