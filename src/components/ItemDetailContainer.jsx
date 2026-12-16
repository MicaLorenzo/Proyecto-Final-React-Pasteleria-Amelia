import { useParams, Link } from 'react-router-dom';
import productos from '../data/productos';
import ItemCount from './ItemCount';

function ItemDetailContainer() {
  const { id } = useParams();
  const producto = productos.find((producto) => String(producto.id) === id);

  if (!producto) {
    return (
      <main className="catalogo">
        <h2>No encontramos ese producto</h2>
        <Link to="/" className="boton">Volver al inicio</Link>
      </main>
    );
  }

  return (
    <main className="catalogo detalle">
      <img src={producto.imagen} alt={producto.nombre} />
      <div>
        <h2>{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <p className="precio">${producto.precio.toLocaleString('es-AR')}</p>
        <p>Stock disponible: {producto.stock}</p>
        <ItemCount stock={producto.stock} />
      </div>
    </main>
  );
}

export default ItemDetailContainer;