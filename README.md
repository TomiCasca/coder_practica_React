# Puru STWD 🛒

E-commerce de streetwear unisex hecho con React para el curso de React de Coderhouse.
Los productos y las órdenes viven en **Cloud Firestore** y los usuarios se autentican con **Firebase Auth**.

## Funcionalidades

- Catálogo desde Firestore con filtro por categoría y orden por precio
- Detalle de producto con control de stock
- Carrito global con Context API (persistido en `localStorage`):
  - agregar sin duplicar (si el producto ya está, suma la cantidad)
  - modificar cantidades, eliminar productos y vaciar el carrito
  - subtotales, total y contador en el ícono del carrito
- Registro, inicio y cierre de sesión con email y contraseña
- Checkout con renderizado condicional: si no hay sesión muestra el acceso, si hay sesión muestra el formulario de compra
- La compra se guarda en la colección `orders` de Firestore y se muestra el ID generado
- Estados de carga (skeletons) y mensajes de error con reintento

## Tecnologías

React 19 · Vite · React Router · Firebase (Firestore + Auth) · Tailwind CSS + daisyUI · Vercel

## Cómo correrlo

1. `npm install`
2. Copiá `.env.example` como `.env.local` y completá los datos de tu app web de Firebase
3. `npm run dev` y abrí `http://localhost:5173`

## Estructura

```
src/
├── components/   # UI: Navbar, Item, ItemDetail, ItemCount, AuthForm, etc.
├── context/      # CartContext y AuthContext
├── data/         # Categorías de la tienda
├── firebase/     # Inicialización de Firebase
├── hooks/        # useCart, useAuth
├── pages/        # Cart, Checkout, Login, OrderConfirmation
├── router/       # Rutas
├── services/     # Acceso a Firestore (productos y órdenes)
└── utils/        # Formato de precios y mensajes de error
scripts/
└── products.json # Catálogo cargado en Firestore
```

## Firestore

- `products`: solo lectura.
- `orders`: cada usuario puede crear y leer solo sus propias órdenes.

Fotos de [Unsplash](https://unsplash.com).
