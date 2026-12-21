import { NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { usuario, cerrarSesion } = useAuth();

  return (
    <nav className="navbar">
      <NavLink to="/" end>Inicio</NavLink>
      <NavLink to="/categoria/tortas">Tortas</NavLink>
      <NavLink to="/categoria/tartas">Tartas</NavLink>
      <NavLink to="/categoria/postres">Postres</NavLink>
      <CartWidget />

      {usuario ? (
        <>
          <span className="sesion">Hola, {usuario.displayName || usuario.email.split('@')[0]}</span>
          <button type="button" onClick={cerrarSesion}>Salir</button>
        </>
      ) : (
        <NavLink to="/login">Ingresar</NavLink>
      )}
    </nav>
  );
}

export default Navbar;