import { Link } from 'react-router-dom';

function CartWidget () {
    return (
        <Link to="/carrito" aria-label="Ver carrito">
        🛒 0 
        </Link>
    );
}
export default CartWidget;
