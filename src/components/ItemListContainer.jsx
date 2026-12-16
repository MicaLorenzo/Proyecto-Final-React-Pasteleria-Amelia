import productos from '../data/productos';
import Item from './Item';

function ItemListContainer() {
    return (
        <main className='catalogo'>
            <h2>Nuestros Productos</h2>
            <div className="grilla"> 
                {productos.map((producto) => (
                    <Item key={producto.id} producto={producto} />
                ))}
            </div>
        </main>
    )
}
export default ItemListContainer;
