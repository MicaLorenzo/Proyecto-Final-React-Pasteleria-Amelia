import { useState } from 'react';

function ItemCount({ stock }) {
  const [cantidad, setCantidad] = useState(1);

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
    </div>
  );
}

export default ItemCount;