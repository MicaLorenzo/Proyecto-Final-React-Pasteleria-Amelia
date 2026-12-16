import { NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Inicio</NavLink>
      <NavLink to="/categoria/tortas">Tortas</NavLink>
      <NavLink to="/categoria/tartas">Tartas</NavLink>
      <NavLink to="/categoria/postres">Postres</NavLink>
      <CartWidget />
    </nav>
  );
}

export default Navbar;