import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useCart } from '../context/CartContext';
import ItemCount from './ItemCount';

function ItemDetailContainer() {
  const { id } = useParams();
  const { carrito, agregarProducto } = useCart();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  function volver() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }

  useEffect(() => {
    setCargando(true);
    setError('');

    getDoc(doc(db, 'productos', id))
      .then((documento) => {
        setProducto(documento.exists() ? { id: documento.id, ...documento.data() } : null);
      })
      .catch(() => setError('No pudimos cargar el producto. Probá recargar la página.'))
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) {
    return (
      <main className="catalogo">
        <p>Cargando producto...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="catalogo">
        <p className="error">{error}</p>
      </main>
    );
  }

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
        <button type="button" className="boton-volver" onClick={volver}>
          ← Volver
        </button>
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