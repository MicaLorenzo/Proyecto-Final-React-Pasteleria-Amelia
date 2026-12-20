import { Link } from 'react-router-dom';

function Item({ producto }) {
  return (
    <article className="tarjeta">
      <img src={producto.imagen} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p>{producto.unidad}</p>
      <p className="precio">${producto.precio.toLocaleString('es-AR')}</p>
      <Link to={`/producto/${producto.id}`} className="boton">
        Ver detalle
      </Link>
    </article>
  );
}

export default Item;