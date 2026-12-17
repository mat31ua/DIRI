# Sesión 05 – Comida Rápida Online (FoodOrder + lazy/Suspense)

```bash
npm install
npm run dev
```

- `src/entities/entities.ts` → interfaz `MenuItem`
- `src/App.tsx` → lista de menús con stock, botón para cambiar de pantalla, `Foods` cargado con `lazy` + `<Suspense>`
- `src/components/Foods.tsx` → carta con imágenes; al pulsar un producto abre `FoodOrder`
- `src/components/FoodOrder.tsx` → cantidad, nombre, teléfono, total, "Enviar pedido" (resta el stock en App) y "Volver al menú"
- Imágenes en `public/images`

Comprobación: en DevTools → Red (filtro JS), al pulsar "Pedir Comida" se descarga un fichero aparte con `Foods`.
