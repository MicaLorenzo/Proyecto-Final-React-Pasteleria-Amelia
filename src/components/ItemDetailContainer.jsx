import { useParams, Link } from 'react-router-dom';
import productos from '../data/productos';
import { useCart } from '../context/CartContext';
import ItemCount from './ItemCount';

function ItemDetailContainer() {
  const { id } = useParams();
  const { carrito, agregarProducto } = useCart();

  const producto = productos.find((producto) => String(producto.id) === id);

  if (!producto) {
    return (
      <main className="catalogo">
        <h2>No encontramos ese producto</h2>
        <Link to="/" className="boton">Volver al inicio</Link>
      </main>
    );
  }

  const itemEnCarrito = carrito.find((item) => item.id === producto.id);
  const enCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;
  const disponible = producto.stock - enCarrito;

  return (
    <main className="catalogo detalle">
      <img src={producto.imagen} alt={producto.nombre} />
      <div>
        <h2>{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <p>{producto.unidad}</p>
        <p className="precio">${producto.precio.toLocaleString('es-AR')}</p>
        <p>Stock disponible: {disponible}</p>

        {enCarrito > 0 && <p>Tenés {enCarrito} en el carrito.</p>}

        {disponible > 0 ? (
          <ItemCount
            stock={disponible}
            onAgregar={(cantidad) => agregarProducto(producto, cantidad)}
          />
        ) : (
          <p>Ya agregaste todo el stock disponible.</p>
        )}
      </div>
    </main>
  );
}

export default ItemDetailContainer;