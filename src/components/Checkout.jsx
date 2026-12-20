import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Checkout() {
  const { carrito, precioTotal } = useCart();
  const [datos, setDatos] = useState({ nombre: '', telefono: '', direccion: '' });
  const [error, setError] = useState('');
  const [listo, setListo] = useState(false);

  function cambiar(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  }

  function enviar(evento) {
    evento.preventDefault();

    if (!datos.nombre.trim() || !datos.telefono.trim() || !datos.direccion.trim()) {
      setError('Completá todos los campos para continuar.');
      return;
    }

    setError('');
    setListo(true);
  }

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
        {listo && <p>Datos completos. Falta conectar Firebase para guardar la orden.</p>}

        <button type="submit" className="boton">Confirmar compra</button>
      </form>
    </main>
  );
}

export default Checkout;