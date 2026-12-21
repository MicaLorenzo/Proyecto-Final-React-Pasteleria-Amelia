# Pastelería Amelia

E-commerce de tortas, tartas y postres artesanales, hecho con React como proyecto final del curso.

**Ver la página:** https://react-pasteleria-amelia.vercel.app

## Funcionalidades

- Catálogo de productos obtenidos desde Cloud Firestore, con filtro por categoría (tortas, tartas y postres)
- Detalle de cada producto con selector de cantidad que respeta el stock disponible
- Carrito de compras: agregar, eliminar, vaciar y calcular cantidades y total
- Registro, inicio y cierre de sesión con email y contraseña; la sesión se mantiene al recargar
- Checkout con renderizado condicional: pide iniciar sesión sin perder el carrito
- Órdenes de compra guardadas en Firestore, con número de confirmación
- Mensajes de carga y de error en el catálogo, el detalle, el login y la compra
- Al volver del detalle de un producto, el catálogo conserva la posición donde estabas
- Diseño adaptado a celulares y computadoras

## Tecnologías utilizadas

- React 19 y JavaScript
- Vite
- React Router
- Firebase: Cloud Firestore y Authentication
- CSS
- Git, GitHub y Vercel

## Cómo instalar y ejecutar el proyecto

1. Clonar el repositorio:

```bash
git clone https://github.com/MicaLorenzo/Proyecto-Final-React-Pasteleria-Amelia.git
cd Proyecto-Final-React-Pasteleria-Amelia
```

2. Instalar las dependencias:

```bash
npm install
```

3. Crear un archivo `.env.local` en la carpeta principal con la configuración de Firebase:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

4. Ejecutar el proyecto:

```bash
npm run dev
```

5. Abrir en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173`).

## Autora

Micaela Lorenzo
