import { useParams } from 'react-router-dom';
import productos from '../data/productos';
import Item from './Item';

function ItemListContainer() {
  const { categoria } = useParams();

  const productosFiltrados = categoria
    ? productos.filter((producto) => producto.categoria === categoria)
    : productos;

  return (
    <main className="catalogo">
      <h2 className="titulo">{categoria || 'Nuestros Productos'}</h2>

      {productosFiltrados.length === 0 && (
        <p>No hay productos en esta categoría.</p>
      )}

      <div className="grilla">
        {productosFiltrados.map((producto) => (
          <Item key={producto.id} producto={producto} />
        ))}
      </div>
    </main>
  );
}

export default ItemListContainer;