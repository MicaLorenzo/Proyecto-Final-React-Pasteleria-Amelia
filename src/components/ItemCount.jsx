import { useState } from 'react';

function ItemCount({ stock, onAgregar }) {
  const [cantidad, setCantidad] = useState(1);

  function agregar() {
    onAgregar(cantidad);
    setCantidad(1);
  }

  return (
    <div className="contador">
      <button
        className="boton"
        onClick={() => setCantidad(cantidad - 1)}
        disabled={cantidad <= 1}
        aria-label="Restar uno"
      >
        −
      </button>
      <span>{cantidad}</span>
      <button
        className="boton"
        onClick={() => setCantidad(cantidad + 1)}
        disabled={cantidad >= stock}
        aria-label="Sumar uno"
      >
        +
      </button>
      <button className="boton" onClick={agregar}>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ItemCount;