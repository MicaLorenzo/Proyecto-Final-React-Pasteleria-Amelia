import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const { carrito, eliminarProducto, vaciarCarrito, precioTotal } = useCart();

  if (carrito.length === 0) {
    return (
      <main className="catalogo">
        <h2 className="titulo">Tu carrito está vacío</h2>
        <Link to="/" className="boton">Ver productos</Link>
      </main>
    );
  }

  return (
    <main className="catalogo">
      <h2 className="titulo">Tu carrito</h2>

      {carrito.map((item) => (
        <article key={item.id} className="carrito-item">
          <img src={item.imagen} alt={item.nombre} />
          <div className="carrito-datos">
            <h3>{item.nombre}</h3>
            <p>{item.cantidad} x ${item.precio.toLocaleString('es-AR')}</p>
            <p className="precio">
              ${(item.precio * item.cantidad).toLocaleString('es-AR')}
            </p>
          </div>
          <button className="boton" onClick={() => eliminarProducto(item.id)}>
            Eliminar
          </button>
        </article>
      ))}

      <div className="carrito-total">
        <p className="precio">Total: ${precioTotal.toLocaleString('es-AR')}</p>
        <div className="acciones">
          <button className="boton" onClick={vaciarCarrito}>Vaciar carrito</button>
          <Link to="/checkout" className="boton">Finalizar compra</Link>
        </div>
      </div>
    </main>
  );
}

export default Cart;