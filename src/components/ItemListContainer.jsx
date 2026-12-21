import { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation, useNavigationType, useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import { guardarScroll, leerScroll } from '../scrollMemoria';
import Item from './Item';

function ItemListContainer() {
  const { categoria } = useParams();
  const { pathname } = useLocation();
  const tipoNavegacion = useNavigationType();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setCargando(true);
    setError('');

    const coleccion = collection(db, 'productos');
    const consulta = categoria
      ? query(coleccion, where('categoria', '==', categoria))
      : coleccion;

    getDocs(consulta)
      .then((resultado) => {
        setProductos(resultado.docs.map((documento) => ({ id: documento.id, ...documento.data() })));
      })
      .catch(() => setError('No pudimos cargar los productos. Probá recargar la página.'))
      .finally(() => setCargando(false));
  }, [categoria]);

  useLayoutEffect(() => {
    if (cargando) return;

    function anotar() {
      guardarScroll(pathname, window.scrollY);
    }

    window.addEventListener('scroll', anotar);
    return () => window.removeEventListener('scroll', anotar);
  }, [pathname, cargando]);

  useEffect(() => {
    if (!cargando && tipoNavegacion === 'POP') {
      window.scrollTo(0, leerScroll(pathname));
    }
  }, [cargando, tipoNavegacion, pathname]);

  return (
    <main className="catalogo">
      <h2 className="titulo">{categoria || 'Nuestros Productos'}</h2>

      {cargando && <p>Cargando productos...</p>}
      {error && <p className="error">{error}</p>}

      {!cargando && !error && productos.length === 0 && (
        <p>No hay productos en esta categoría.</p>
      )}

      <div className="grilla">
        {productos.map((producto) => (
          <Item key={producto.id} producto={producto} />
        ))}
      </div>
    </main>
  );
}

export default ItemListContainer;