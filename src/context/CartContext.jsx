import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();
const CLAVE = "carrito-pasteleria-amelia";

function leerCarritoGuardado() {
  try {
    const guardado = localStorage.getItem(CLAVE);
    return guardado ? JSON.parse(guardado) : [];
  } catch {
    return [];
  }
}

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(leerCarritoGuardado);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(carrito));
    } catch {
      // Si el navegador no deja guardar, el carrito sigue funcionando igual.
    }
  }, [carrito]);

  function agregarProducto(producto, cantidad) {
    const yaEsta = carrito.some((item) => item.id === producto.id);

    if (yaEsta) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item,
        ),
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad }]);
    }
  }

  function eliminarProducto(id) {
    setCarrito(carrito.filter((item) => item.id !== id));
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  const cantidadTotal = carrito.reduce(
    (total, item) => total + item.cantidad,
    0,
  );
  const precioTotal = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        vaciarCarrito,
        cantidadTotal,
        precioTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
