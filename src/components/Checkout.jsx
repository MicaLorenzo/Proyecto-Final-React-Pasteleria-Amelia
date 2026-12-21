import { useState } from 'react';
import { Link } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Login from './Login';

function Checkout() {
  const { carrito, precioTotal, vaciarCarrito } = useCart();
  const { usuario, cargandoUsuario } = useAuth();
  const [datos, setDatos] = useState({ nombre: '', telefono: '', direccion: '' });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [ordenId, setOrdenId] = useState('');

  function cambiar(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  }

  async function enviar(evento) {
    evento.preventDefault();

    if (!datos.nombre.trim() || !datos.telefono.trim() || !datos.direccion.trim()) {
      setError('Completá todos los campos para continuar.');
      return;
    }

    setError('');
    setEnviando(true);

    const orden = {
      usuario: { id: usuario.uid, email: usuario.email },
      comprador: {
        nombre: datos.nombre.trim(),
        telefono: datos.telefono.trim(),
        direccion: datos.direccion.trim(),
      },
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
      })),
      total: precioTotal,
      fecha: serverTimestamp(),
    };

    try {
      const respuesta = await addDoc(collection(db, 'orders'), orden);
      setOrdenId(respuesta.id);
      vaciarCarrito();
    } catch {
      setError('No pudimos registrar tu compra. Tu carrito sigue guardado: probá de nuevo.');
    } finally {
      setEnviando(false);
    }
  }

  if (ordenId) {
    return (
      <main className="catalogo">
        <h2 className="titulo">¡Gracias por tu compra!</h2>
        <p>Tu número de orden es:</p>
        <p className="orden-id">{ordenId}</p>
        <Link to="/" className="boton">Volver al inicio</Link>
      </main>
    );
  }

  if (carrito.length === 0) {
    return (
      <main className="catalogo">
        <h2 className="titulo">Tu carrito está vacío</h2>
        <Link to="/" className="boton">Ver productos</Link>
      </main>
    );
  }

  if (cargandoUsuario) {
    return (
      <main className="catalogo">
        <p>Verificando tu sesión...</p>
      </main>
    );
  }

    if (!usuario) {
    return (
      <main>
        <div className="contenedor">
          <p className="aviso">Para finalizar la compra, iniciá sesión. Tu carrito se mantiene.</p>
        </div>
        <Login destino="/checkout" />
      </main>
    );
  }
  return (
    <main className="catalogo">
      <h2 className="titulo">Finalizar compra</h2>
      <p className="precio">Total: ${precioTotal.toLocaleString('es-AR')}</p>

      <form className="formulario" onSubmit={enviar}>
        <label className="campo">
          Nombre y apellido
          <input name="nombre" value={datos.nombre} onChange={cambiar} />
        </label>

        <label className="campo">
          Teléfono
          <input name="telefono" type="tel" value={datos.telefono} onChange={cambiar} />
        </label>

        <label className="campo">
          Dirección de entrega
          <input name="direccion" value={datos.direccion} onChange={cambiar} />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="boton" disabled={enviando}>
          {enviando ? 'Registrando tu compra...' : 'Confirmar compra'}
        </button>
      </form>
    </main>
  );
}

export default Checkout;