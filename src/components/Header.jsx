import { Link } from 'react-router-dom';
import Navbar from './Navbar';

function Header() {
  return (
    <header className="header">
      <Link to="/" className="marca">
        <img src="/logo-header.png" alt="" className="logo" />
        <h1>Pastelería Amelia</h1>
      </Link>
      <Navbar />
    </header>
  );
}

export default Header;