import productos from '../data/productos';

function ItemListContainer() {
    return(
        <main className="catalogo">
            <h2>Nuestros Productos</h2>
            <ul>
                {productos.map((producto)=> (
                    <li key={producto.id}>
                        {producto.nombre} - ${producto.precio}
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default ItemListContainer;